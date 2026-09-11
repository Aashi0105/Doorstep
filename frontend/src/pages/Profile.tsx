import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserCircle, Calendar, Clock, Phone, MapPin, Tag, Trash2, XCircle, Wrench, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';

interface Booking {
  _id: string;
  serviceId?: {
    _id: string;
    serviceName: string;
    description: string;
    price: number;
    duration: number;
  };
  workerId?: {
    name: string;
    phone: string;
    rating: number;
  };
  status: string;
  date: string;
}

interface UserProfileData {
  name: string;
  phone: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  bookings: Booking[];
}

function Profile() {
  const { isAuthenticated, token, user, logout } = useAuth();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const fetchProfile = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const endpoint = user?.role === 'worker'
        ? API_ENDPOINTS.PROFILE.MY_WORKER
        : API_ENDPOINTS.PROFILE.MY_USER;

      const res = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Failed to fetch profile data');

      const data = await res.json();
      if (user?.role === 'worker') {
        setProfileData({
          name: data.worker?.name || 'Service Provider',
          phone: data.worker?.phone || 'N/A',
          bookings: [],
        });
      } else {
        setProfileData(data.user);
      }
    } catch (err: any) {
      setError('Unable to load profile data from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [isAuthenticated, token, user?.role]);

  const handleCancelBooking = async (bookingId: string) => {
    if (!token) return;
    setCancellingId(bookingId);

    try {
      const res = await fetch(API_ENDPOINTS.BOOKINGS.CANCEL(bookingId), {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        fetchProfile();
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to cancel booking');
      }
    } catch (err) {
      alert('Network error cancelling booking');
    } finally {
      setCancellingId(null);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!token || !window.confirm('Remove this booking from your history?')) return;

    try {
      const res = await fetch(API_ENDPOINTS.BOOKINGS.DELETE(bookingId), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        fetchProfile();
      }
    } catch (err) {
      alert('Network error deleting booking');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1118] text-white pt-24 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* User Card */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 sm:p-8 mb-10 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <UserCircle className="w-10 h-10" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{profileData?.name || 'Valued User'}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gray-800 text-gray-300 border border-gray-700">
                  {user?.role || 'Customer'}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400 mt-1.5">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {profileData?.phone || 'No phone on file'}
                </span>
                {profileData?.address?.city && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {profileData.address.city}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user?.role === 'worker' && (
              <Link
                to="/worker-dashboard"
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <Wrench className="w-3.5 h-3.5" />
                Go to Provider Portal
              </Link>
            )}
            <button
              onClick={logout}
              className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {/* Customer Bookings Section */}
        {user?.role !== 'worker' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Your Bookings History</h2>
                <p className="text-gray-400 text-xs mt-0.5">Track and manage your upcoming home services</p>
              </div>
              <Link
                to="/services"
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                + Book Another Service
              </Link>
            </div>

            {(!profileData?.bookings || profileData.bookings.length === 0) ? (
              <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-12 text-center">
                <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-1">No Active or Past Bookings</h3>
                <p className="text-gray-400 text-xs mb-6 max-w-sm mx-auto">
                  You have not scheduled any service appointments yet. Explore our verified specialists to book your first service.
                </p>
                <Link
                  to="/services"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-colors"
                >
                  Browse Available Services
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profileData.bookings.map((booking) => {
                  const serviceName = booking.serviceId?.serviceName || 'Home Service';
                  const servicePrice = booking.serviceId?.price;

                  return (
                    <div
                      key={booking._id}
                      className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-bold text-white">{serviceName}</h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              booking.status === 'Completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : booking.status === 'Confirmed'
                                ? 'bg-blue-500/20 text-blue-400'
                                : booking.status === 'Cancelled'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        {booking.serviceId?.description && (
                          <p className="text-gray-400 text-xs mb-4 line-clamp-2">
                            {booking.serviceId.description}
                          </p>
                        )}

                        <div className="space-y-2 text-xs text-gray-300 mb-4 bg-gray-800/40 p-3 rounded-lg border border-gray-800">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 text-gray-400">
                              <Calendar className="w-3.5 h-3.5" />
                              Scheduled:
                            </span>
                            <span className="font-medium text-white">{new Date(booking.date).toLocaleDateString()}</span>
                          </div>

                          {servicePrice !== undefined && (
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1 text-gray-400">
                                <Tag className="w-3.5 h-3.5" />
                                Fee:
                              </span>
                              <span className="font-medium text-emerald-400">₹{servicePrice}</span>
                            </div>
                          )}

                          {booking.workerId?.name && (
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">Assigned Provider:</span>
                              <span className="font-medium text-white">{booking.workerId.name}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-800 text-xs">
                        {booking.status === 'Pending' && (
                          <button
                            onClick={() => handleCancelBooking(booking._id)}
                            disabled={cancellingId === booking._id}
                            className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-red-500/10"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Cancel
                          </button>
                        )}
                        {(booking.status === 'Completed' || booking.status === 'Cancelled') && (
                          <button
                            onClick={() => handleDeleteBooking(booking._id)}
                            className="text-gray-500 hover:text-red-400 transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-800"
                            title="Remove from history"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;