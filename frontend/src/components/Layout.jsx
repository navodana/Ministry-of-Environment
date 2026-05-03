import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-primary rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">ME</span>
              </div>
              <span className="text-xl font-bold text-gray-800">MINISTRY OF ENVIRONMENT SRI LANKA</span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`font-medium transition-colors ${
                  location.pathname === '/' ? 'text-green-primary' : 'text-gray-700 hover:text-green-primary'
                }`}
              >
Home
              </Link>
              <Link 
                to="/about" 
                className={`font-medium transition-colors ${
                  location.pathname === '/about' ? 'text-green-primary' : 'text-gray-700 hover:text-green-primary'
                }`}
              >
About
              </Link>
              <Link 
                to="/our-works" 
                className={`font-medium transition-colors ${
                  location.pathname === '/our-works' ? 'text-green-primary' : 'text-gray-700 hover:text-green-primary'
                }`}
              >
Our Works
              </Link>
              <Link 
                to="/contact" 
                className={`font-medium transition-colors ${
                  location.pathname === '/contact' ? 'text-green-primary' : 'text-gray-700 hover:text-green-primary'
                }`}
              >
Contact Us
              </Link>
              
              {/* Admin Login Link */}
              <Link 
                to="/admin/login" 
                className="bg-green-primary text-white px-4 py-2 rounded-lg hover:bg-green-secondary transition-colors font-medium"
              >
Admin
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-green-primary transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="space-y-2">
                <Link 
                  to="/" 
                  className={`block px-4 py-2 font-medium transition-colors ${
                    location.pathname === '/' ? 'text-green-primary bg-green-50' : 'text-gray-700 hover:bg-green-50 hover:text-green-primary'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
  Home
                </Link>
                <Link 
                  to="/about" 
                  className={`block px-4 py-2 font-medium transition-colors ${
                    location.pathname === '/about' ? 'text-green-primary bg-green-50' : 'text-gray-700 hover:bg-green-50 hover:text-green-primary'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
  About
                </Link>
                <Link 
                  to="/our-works" 
                  className={`block px-4 py-2 font-medium transition-colors ${
                    location.pathname === '/our-works' ? 'text-green-primary bg-green-50' : 'text-gray-700 hover:bg-green-50 hover:text-green-primary'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
  Our Works
                </Link>
                <Link 
                  to="/contact" 
                  className={`block px-4 py-2 font-medium transition-colors ${
                    location.pathname === '/contact' ? 'text-green-primary bg-green-50' : 'text-gray-700 hover:bg-green-50 hover:text-green-primary'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-green-primary text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow the Ministry Of Environment</h3>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-green-light transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                    <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998z"/>
                    <circle cx="18.406" cy="5.594" r="1.44"/>
                  </svg>
                </a>
                <a href="#" className="hover:text-green-light transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="hover:text-green-light transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="hover:text-green-light transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-2 text-sm">
                <p>Sobadam Piyasa, 416/C/1, Robert Gunawardana Mawatha, Battaramulla. Sri Lanka.</p>
                <p>Email: info@env.gov.lk</p>
                <p>Phone: +94 1120 341000</p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="flex space-x-4 text-sm">
                <Link to="/about" className="hover:text-green-light transition-colors">About</Link>
                <Link to="#" className="hover:text-green-light transition-colors">Map</Link>
                <Link to="/about" className="hover:text-green-light transition-colors">Vision & Mission</Link>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-green-secondary mt-8 pt-8 text-center text-sm">
            <p>© 2025 Ministry of Environment, Sri Lanka. All Rights Reserved. Designed and Developed by Navodya, Gagul, Hansana. Last updated: October 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
