import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">Contact Us</h1>
          <p className="text-gray-400 text-base sm:text-lg">
            Have questions about booking a service or joining our network of service professionals? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Call Center</h2>
                <p className="text-gray-400 text-sm mt-1">+91 (0) 800-366-7783</p>
                <p className="text-gray-500 text-xs mt-0.5">Mon - Sun, 8:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Email Support</h2>
                <p className="text-gray-400 text-sm mt-1">support@doorstep.local</p>
                <p className="text-gray-500 text-xs mt-0.5">Responses within 24 business hours</p>
              </div>
            </div>

            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Operations Hub</h2>
                <p className="text-gray-400 text-sm mt-1">DoorStep Technologies Pvt Ltd</p>
                <p className="text-gray-500 text-xs mt-0.5">Bangalore / Mumbai, India</p>
              </div>
            </div>

            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Service Hours</h2>
                <p className="text-gray-400 text-sm mt-1">7 Days a Week</p>
                <p className="text-gray-500 text-xs mt-0.5">Home service slots: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-2 bg-gray-900/60 border border-gray-800 rounded-2xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-16">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Message Sent Successfully</h2>
                <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
                  Thank you for contacting DoorStep. A customer support representative will review your message and reach out shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold mb-2">Send an Inquiry</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Service Inquiry / Provider Partnership"
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe how we can assist you..."
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2 text-sm shadow-md"
                >
                  <Send className="w-4 h-4" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
