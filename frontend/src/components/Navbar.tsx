import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircle, Wrench, Calendar, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[#0f1118]/95 backdrop-blur border-b border-gray-800 py-4 px-6 fixed w-full top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="text-blue-500">Door</span>Step
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-gray-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
            Services
          </Link>
          <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
            Contact
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4 border-l border-gray-700 pl-4">
              {user?.role === 'worker' ? (
                <Link
                  to="/worker-dashboard"
                  className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  title="Worker Dashboard"
                >
                  <Wrench className="w-4 h-4" />
                  <span className="hidden sm:inline">Provider Portal</span>
                </Link>
              ) : (
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors"
                  title="My Bookings & Profile"
                >
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">My Bookings</span>
                </Link>
              )}

              <Link to="/profile" className="text-gray-300 hover:text-white transition-colors" title="Profile">
                <UserCircle className="w-7 h-7 text-gray-400 hover:text-white transition-colors" />
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-gray-800 text-gray-200 hover:bg-gray-700 px-3 py-1.5 rounded text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-gray-700 pl-4">
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded font-medium transition-colors"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;