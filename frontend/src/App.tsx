import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import BookService from './pages/BookService';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import WorkerDashboard from './pages/WorkerDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0f1118] text-gray-100 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/book/:id" element={<BookService />} />
              <Route path="/book" element={<BookService />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/worker-dashboard" element={<WorkerDashboard />} />
            </Routes>
          </main>

          <footer className="border-t border-gray-800/80 bg-gray-950/80 py-8 text-center text-xs text-gray-500">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p>© {new Date().getFullYear()} DoorStep Technologies Pvt Ltd. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="/about" className="hover:text-gray-400 transition-colors">About</a>
                <a href="/services" className="hover:text-gray-400 transition-colors">Services</a>
                <a href="/contact" className="hover:text-gray-400 transition-colors">Contact</a>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;