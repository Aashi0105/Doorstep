import React, { useEffect, useState } from 'react';
import { PlusCircle, Wrench, CheckCircle, Clock, Trash2, Calendar, Phone, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';

interface WorkerService {
  _id: string;
  serviceName: string;
  description: string;
  price: number;
  duration: number;
  available: boolean;
}

interface AssignedBooking {
  _id: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: any;
  service?: {
    serviceName: string;
    price: number;
    duration: number;
  };
  date: string;
  status: string;
}

function WorkerDashboard() {
  const { token, user } = useAuth();
  const [services, setServices] = useState<WorkerService[]>([]);
  const [bookings, setBookings] = useState<AssignedBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // Add Service Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newService, setNewService] = useState({
    serviceName: '',
    description: '',
    price: '',
    duration: '60',
  });
  const [addingService, setAddingService] = useState(false);

  const fetchDashboardData = async () => {
    if (!token) return;
    setLoading(true);
    setError('');

    try {
      // 1. Fetch worker services
      const sRes = await fetch(API_ENDPOINTS.SERVICES.MY, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (sRes.ok) {
        const sData = await sRes.json();
        setServices(sData.services || []);
      }

      // 2. Fetch assigned bookings
      const bRes = await fetch(API_ENDPOINTS.BOOKINGS.WORKER_BOOKINGS, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (bRes.ok) {
        const bData = await bRes.json();
        setBookings(bData.bookings || []);
      }
    } catch (err) {
      setError('Unable to load worker portal data from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingService(true);
    setError('');

    try {
      const res = await fetch(API_ENDPOINTS.SERVICES.ADD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceName: newService.serviceName,
          description: newService.description,
          price: parseFloat(newService.price),
          duration: parseInt(newService.duration, 10),
          available: true,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setActionSuccess('Service added successfully!');
        setShowAddModal(false);
        setNewService({ serviceName: '', description: '', price: '', duration: '60' });
        fetchDashboardData();
        setTimeout(() => setActionSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to add service.');
      }
    } catch (err) {
      setError('Network error while adding service.');
    } finally {
      setAddingService(false);
    }
  };

  const handleDeleteService = async (serviceId: string) => {
    if (!window.confirm('Are you sure you want to remove this service offering?')) return;

    try {
      const res = await fetch(API_ENDPOINTS.SERVICES.DELETE(serviceId), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setActionSuccess('Service deleted.');
        fetchDashboardData();
        setTimeout(() => setActionSuccess(''), 3000);
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to delete service.');
      }
    } catch (err) {
      setError('Network error deleting service.');
    }
  };

  const handleAcceptBooking = async (bookingId: string) => {
    try {
      const res = await fetch(API_ENDPOINTS.BOOKINGS.ACCEPT(bookingId), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setActionSuccess('Booking confirmed!');
        fetchDashboardData();
        setTimeout(() => setActionSuccess(''), 3000);
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to accept booking.');
      }
    } catch (err) {
      setError('Network error accepting booking.');
    }
  };

  const handleCompleteBooking = async (bookingId: string) => {
    try {
      const res = await fetch(API_ENDPOINTS.BOOKINGS.COMPLETE(bookingId), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setActionSuccess('Booking marked as completed!');
        fetchDashboardData();
        setTimeout(() => setActionSuccess(''), 3000);
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to complete booking.');
      }
    } catch (err) {
      setError('Network error completing booking.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-2 border border-blue-500/20">
              <Wrench className="w-3.5 h-3.5" />
              Service Provider Portal
            </div>
            <h1 className="text-3xl font-bold">Provider Dashboard</h1>
            <p className="text-gray-400 text-sm">Manage your service offerings and job requests</p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Service
          </button>
        </div>

        {actionSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="space-y-12">
            {/* Section 1: Assigned Bookings */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Assigned Appointments ({bookings.length})
                </h2>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-8 text-center text-gray-400 text-sm">
                  No appointments currently assigned to you. Once customers book your services, they will appear here.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-bold text-white text-lg">
                            {booking.service?.serviceName || 'Home Service'}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              booking.status === 'Completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : booking.status === 'Confirmed'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-xs text-gray-300 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Customer:</span>
                            <span className="font-medium text-white">{booking.customerName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-gray-500" />
                            <span>{booking.customerPhone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-gray-500" />
                            <span>{new Date(booking.date).toLocaleString()}</span>
                          </div>
                          {booking.customerAddress && (
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-gray-500" />
                              <span>
                                {typeof booking.customerAddress === 'string'
                                  ? booking.customerAddress
                                  : `${booking.customerAddress.street || ''} ${booking.customerAddress.city || ''}`}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2 pt-3 border-t border-gray-800">
                        {booking.status === 'Pending' && (
                          <button
                            onClick={() => handleAcceptBooking(booking._id)}
                            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg text-xs font-semibold transition-colors"
                          >
                            Accept Booking
                          </button>
                        )}
                        {booking.status === 'Confirmed' && (
                          <button
                            onClick={() => handleCompleteBooking(booking._id)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-1.5 rounded-lg text-xs font-semibold transition-colors"
                          >
                            Mark Completed
                          </button>
                        )}
                        {booking.status === 'Completed' && (
                          <span className="text-xs text-emerald-400 font-medium py-1">
                            ✓ Job Completed
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 2: Services Listed by Provider */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-blue-400" />
                  Your Offered Services ({services.length})
                </h2>
              </div>

              {services.length === 0 ? (
                <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-8 text-center text-gray-400 text-sm">
                  You have not registered any service offerings yet. Click "Add New Service" above to start receiving customer jobs.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {services.map((svc) => (
                    <div
                      key={svc._id}
                      className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-white text-base">{svc.serviceName}</h3>
                          <button
                            onClick={() => handleDeleteService(svc._id)}
                            className="text-gray-500 hover:text-red-400 transition-colors p-1"
                            title="Remove Service"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-gray-400 text-xs mb-4 line-clamp-3">{svc.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-gray-800 text-xs text-gray-300">
                        <span className="font-semibold text-emerald-400">₹{svc.price}</span>
                        <span className="flex items-center gap-1 text-gray-400">
                          <Clock className="w-3 h-3" />
                          {svc.duration || 60} mins
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add Service Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-lg shadow-2xl">
              <h2 className="text-xl font-bold mb-1">Add Service Offering</h2>
              <p className="text-gray-400 text-xs mb-6">List a new specialty service under your profile</p>

              <form onSubmit={handleAddService} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Service Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AC Gas Refill & Servicing"
                    value={newService.serviceName}
                    onChange={(e) => setNewService({ ...newService, serviceName: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Description</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe what is included in this service..."
                    value={newService.description}
                    onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      placeholder="499"
                      value={newService.price}
                      onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                      className="w-full p-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Duration (minutes)</label>
                    <input
                      type="number"
                      min="15"
                      placeholder="60"
                      value={newService.duration}
                      onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                      className="w-full p-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-white bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={addingService}
                    className="px-5 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    {addingService && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{addingService ? 'Saving...' : 'Add Service'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkerDashboard;
