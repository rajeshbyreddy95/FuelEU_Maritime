import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent font-display">
              🌊 FuelEU Marine
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/route-analysis"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
            >
              Routes
            </Link>
            <Link
              to="/ghg-comparison"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
            >
              Compare
            </Link>
            <Link
              to="/banking-pooling"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
            >
              Banking & Pooling
            </Link>
            <Link
              to="/compliance-reporting"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
            >
              Compliance
            </Link>
            
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Link
              to="/route-analysis"
              className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700 transition-colors font-semibold"
            >
              Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-sky-600 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/route-analysis"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Routes
            </Link>
            <Link
              to="/ghg-comparison"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Compare
            </Link>
            <Link
              to="/banking-pooling"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Banking & Pooling
            </Link>
            <Link
              to="/compliance-reporting"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Compliance
            </Link>
            <Link
              to="/learn-more"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Learn More
            </Link>
            <Link
              to="/route-analysis"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md bg-sky-600 text-white hover:bg-sky-700 transition-colors font-medium mt-4"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
