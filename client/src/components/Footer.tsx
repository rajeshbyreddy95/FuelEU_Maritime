import React from 'react';

interface FooterProps {}

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mb-4 font-display">
              🌊 FuelEU Marine
            </div>
            <p className="text-gray-400 leading-relaxed">
              Simplifying FuelEU Maritime compliance for modern shipping companies.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/route-analysis" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com/rajeshbyreddy95" className="text-gray-400 hover:text-sky-400 transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://x.com/rajeshbyreddy" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/rajeshbyreddy95/" className="text-gray-400 hover:text-sky-400 transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:rajeshbyreddy95@gmail.com" className="text-gray-400 hover:text-sky-400 transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 FuelEU Marine. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-sky-600 via-blue-600 to-transparent"></div>
    </footer>
  );
};

export default Footer;
