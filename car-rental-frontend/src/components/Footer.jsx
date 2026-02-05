import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-blue-500 mb-4">CarRental</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium car rental services providing you with the best experience for your journeys. Safe, reliable, and affordable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-blue-500 transition">Home</Link></li>
              <li><Link to="/customer/home" className="hover:text-blue-500 transition">Book a Car</Link></li>
              <li><Link to="/login" className="hover:text-blue-500 transition">Login</Link></li>
              <li><Link to="/register" className="hover:text-blue-500 transition">Register</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center"><Mail className="w-4 h-4 mr-2" /> support@carrental.com</li>
              <li className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +91 98765 43210</li>
              <li className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> 123 Car Street, Bangalore, India</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} CarRental System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
