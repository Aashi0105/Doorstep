import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, Tag, CheckCircle2, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import { ServiceItem } from './Services';

function BookService() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, token, user } = useAuth();

  const [service, setService] = useState<ServiceItem | null>(() => {
    return (location.state as { service?: ServiceItem })?.service || null;
  });
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successBooking, setSuccessBooking] = useState<any | null>(null);

  useEffect(() => {
    // If service not passed in router state, fetch by ID or list
    if (!service && id) {
      const fetchService = async () => {
        try {
          const res = await fetch(API_ENDPOINTS.SERVICES.ALL);
          if (res.ok) {
            const data = await res.json();
            const found = data.services?.find((s: any) => s._id === id);
            if (found) setService(found);
          }
        } catch (e) {
          // Ignore
        }
      };
      fetchService();
    }
  }, [id, service]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user?.role === 'worker') {
      setError('Service providers cannot book services. Please log in with a customer account.');
      return;
    }

    setLoading(true);

    try {
      const targetServiceId = service?._id || id;

      if (!targetServiceId) {
        // Fallback for mockup service without DB ID
        setSuccessBooking({
          serviceName: service?.serviceName || 'Custom Service',
          date: `${selectedDate} at ${selectedTime}`,
          price: service?.price || 499,
          status: 'Confirmed (Mock Booking)'
        });
        setLoading(false);
        return;
      }

      const bookingDateTime = new Date(`${selectedDate}T${selectedTime}:00`);

      const res = await fetch(API_ENDPOINTS.BOOKINGS.BOOK(targetServiceId), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          date: bookingDateTime.toISOString()
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessBooking(data.booking);
      } else {
        setError(data.message || 'Failed to complete booking. Please try again.');
      }
    } catch (err) {
      setError('Network error: Unable to connect to booking server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        {successBooking ? (
          <div className="bg-gray-900/70 border border-emerald-500/30 rounded-2xl p-8 text-center shadow-xl">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4 animate-bounce" />
            <h2 className="text-3xl font-bold mb-2 text-white">Booking Confirmed!</h2>
            <p className="text-gray-300 text-sm mb-6">
              Your service appointment has been scheduled successfully. Our professional provider will arrive at the scheduled time.
            </p>

            <div className="bg-gray-800/60 rounded-xl p-5 max-w-md mx-auto text-left border border-gray-700/60 mb-6 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Service:</span>
                <span className="font-semibold text-white">{service?.serviceName || 'Home Service'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Scheduled Date:</span>
                <span className="font-semibold text-white">{selectedDate} ({selectedTime})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Total:</span>
                <span className="font-semibold text-emerald-400">₹{service?.price || 499}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="font-semibold text-blue-400">Pending Provider Acceptance</span>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Link
                to="/profile"
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
              >
                View in My Bookings
              </Link>
              <Link
                to="/services"
                className="bg-gray-800 hover:bg-gray-700 text-gray-200 px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
              >
                Book Another Service
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Book Service Appointment</h1>
            <p className="text-gray-400 text-sm mb-8">
              Select your preferred date and time for home service delivery.
            </p>

            {/* Service Summary Card */}
            <div className="bg-gray-800/50 border border-gray-700/60 rounded-xl p-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Selected Service</span>
                <h2 className="text-xl font-bold text-white mt-0.5">
                  {service?.serviceName || 'Standard Home Service'}
                </h2>
                <p className="text-gray-400 text-xs mt-1 max-w-lg">
                  {service?.description || 'Professional home technician service with guaranteed quality.'}
                </p>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <div className="flex items-center gap-1 text-sm font-bold text-emerald-400">
                    <Tag className="w-4 h-4" />
                    ₹{service?.price || 499}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <Clock className="w-3 h-3" />
                    {service?.duration || 60} mins
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-400" />
                    Time Slot
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                  >
                    <option value="09:00">09:00 AM - 10:00 AM</option>
                    <option value="10:00">10:00 AM - 11:00 AM</option>
                    <option value="12:00">12:00 PM - 01:00 PM</option>
                    <option value="14:00">02:00 PM - 03:00 PM</option>
                    <option value="16:00">04:00 PM - 05:00 PM</option>
                    <option value="18:00">06:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>

              {!isAuthenticated && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <span>You are not signed in. You can proceed, and we will prompt you to log in to complete your booking.</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-4 border-t border-gray-800">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 text-base shadow-lg"
                >
                  {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                  <span>{isAuthenticated ? 'Confirm & Place Booking' : 'Sign In & Book'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookService;
