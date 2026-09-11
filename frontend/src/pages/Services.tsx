import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Tag, Sparkles, Loader2, Search } from 'lucide-react';
import { API_ENDPOINTS } from '../config/api';

export interface ServiceItem {
  _id?: string;
  serviceName: string;
  description: string;
  price: number;
  duration?: number;
  available?: boolean;
  image?: string;
}

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    serviceName: "Professional Electrician",
    description: "Certified electrical diagnostics, appliance installations, circuit repairs, and rewiring.",
    price: 499,
    duration: 60,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1169&q=80"
  },
  {
    serviceName: "Deep Home Cleaning",
    description: "Thorough multi-room sanitized cleaning, kitchen degreasing, bathroom scrubbing, and dusting.",
    price: 999,
    duration: 120,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1170&q=80"
  },
  {
    serviceName: "Expert Plumbing Services",
    description: "Leak detection, pipeline unclogging, bathroom fixture fittings, and heater installations.",
    price: 399,
    duration: 45,
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1169&q=80"
  },
  {
    serviceName: "Carpentry & Furniture Assembly",
    description: "Custom woodwork, furniture repairs, door lock adjustments, and precision fittings.",
    price: 599,
    duration: 90,
    image: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=1170&q=80"
  }
];

function Services() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLiveApi, setIsLiveApi] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(API_ENDPOINTS.SERVICES.ALL);
        if (res.ok) {
          const data = await res.json();
          if (data.services && data.services.length > 0) {
            setServices(data.services);
            setIsLiveApi(true);
            return;
          }
        }
      } catch (err) {
        // Backend not reachable, fall back to default catalog
      } finally {
        setLoading(false);
      }

      // Default fallback
      setServices(DEFAULT_SERVICES);
      setIsLiveApi(false);
    };

    fetchServices();
  }, []);

  const filteredServices = services.filter((s) =>
    s.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-4 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Professional Services
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Services at Your Doorstep
          </h1>
          <p className="text-gray-400 text-base sm:text-lg">
            Book certified, background-checked specialists for all your home care, repairs, and improvements.
          </p>

          {/* Search Bar */}
          <div className="mt-8 relative max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search services (plumbing, cleaning...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-800/80 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {/* Live API Badge indicator */}
        <div className="flex justify-end mb-6 text-xs text-gray-500">
          {isLiveApi ? (
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Database Catalog
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-gray-400">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Catalog Preview Mode
            </span>
          )}
        </div>

        {/* Content Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service, index) => {
              const imageSrc =
                service.image ||
                DEFAULT_SERVICES[index % DEFAULT_SERVICES.length]?.image ||
                'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1170&q=80';

              const bookLink = service._id ? `/book/${service._id}` : `/book?service=${encodeURIComponent(service.serviceName)}`;

              return (
                <div
                  key={service._id || index}
                  className="group relative bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all flex flex-col"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <img
                      src={imageSrc}
                      alt={service.serviceName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
                    <div className="absolute top-3 right-3 bg-gray-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-white border border-gray-700 flex items-center gap-1">
                      <Tag className="w-3 h-3 text-blue-400" />
                      ₹{service.price}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">
                        {service.serviceName}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-800/80">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        <span>Approx. {service.duration || 60} mins</span>
                      </div>

                      <Link
                        to={bookLink}
                        state={{ service }}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 shadow-md"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filteredServices.length === 0 && !loading && (
          <div className="text-center py-16 bg-gray-900/40 rounded-xl border border-gray-800">
            <p className="text-gray-400 mb-2">No services found matching "{searchQuery}"</p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-blue-400 hover:text-blue-300 text-sm font-medium"
            >
              Clear Search Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;