import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Award, Users, ArrowRight, Star, Sparkles } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-6 border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              On-Demand Home Services Platform
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Expert Home Care & Maintenance, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Delivered Right to Your Door</span>
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              Connect with certified electricians, professional cleaners, plumbers, and carpenters. Transparent upfront pricing, verified specialists, and guaranteed reliability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 group text-base"
              >
                <span>Browse Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/signup"
                className="bg-gray-800 hover:bg-gray-700 text-gray-200 px-8 py-3.5 rounded-xl font-bold transition-all border border-gray-700 flex items-center justify-center text-base"
              >
                Join as a Professional
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Background Glow */}
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Trust & Quality Badges */}
      <section className="py-12 border-y border-gray-800 bg-gray-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Verified Experts</h3>
                <p className="text-gray-400 text-xs">Background-checked technicians</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">On-Time Arrival</h3>
                <p className="text-gray-400 text-xs">Scheduled at your convenience</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Fixed Pricing</h3>
                <p className="text-gray-400 text-xs">No hidden surprises or charges</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Satisfaction First</h3>
                <p className="text-gray-400 text-xs">Rated 4.8/5 across services</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Categories</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Popular Home Solutions</h2>
            </div>
            <Link
              to="/services"
              className="text-blue-400 hover:text-blue-300 font-semibold text-sm flex items-center gap-1"
            >
              View all services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Electrical Repair",
                desc: "Switches, wiring, fixtures, and appliance fault fixes.",
                tag: "Starting ₹399",
                img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
              },
              {
                title: "Deep Sanitization",
                desc: "Full home sanitizing, kitchen deep clean, and scrubbing.",
                tag: "Starting ₹899",
                img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
              },
              {
                title: "Plumbing Fixes",
                desc: "Pipe leaks, blockage clearances, and tap replacements.",
                tag: "Starting ₹349",
                img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=600&q=80"
              },
              {
                title: "Custom Carpentry",
                desc: "Furniture assembly, latch fittings, and custom woodcraft.",
                tag: "Starting ₹499",
                img: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=600&q=80"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all group flex flex-col"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-gray-950/80 backdrop-blur px-2.5 py-0.5 rounded text-xs font-semibold text-white">
                    {item.tag}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4">{item.desc}</p>
                  </div>
                  <Link
                    to="/services"
                    className="text-blue-400 hover:text-blue-300 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    Book Specialist &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready for Hassle-Free Home Services?</h2>
          <p className="text-gray-300 text-base max-w-xl mx-auto mb-8">
            Create your account now to schedule appointments, manage bookings, and experience premium home services.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg text-sm"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              className="bg-gray-800 hover:bg-gray-700 text-gray-200 px-8 py-3 rounded-xl font-bold transition-colors border border-gray-700 text-sm"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
