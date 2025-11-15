'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
  <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
    {/* Main Footer Grid */}
    <div className="grid md:grid-cols-4 gap-8 md:gap-12 lg:gap-16 mb-12">
      {/* Company Section */}
      <div>
        <h3 className="text-white text-lg font-semibold mb-6">Retail Business</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Elevating retail experiences through innovative solutions and customer-first strategies.
        </p>
        <div className="flex gap-4 mt-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 w-6 h-6 flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 w-6 h-6 flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 002.856-3.51 10 10 0 01-2.856.973 5 5 0 00-8.654-3.08 5 5 0 00-1.584 6.223 14.1 14.1 0 01-10.258-5.196 5 5 0 001.548 6.686 5 5 0 01-2.267-.616v.06a5 5 0 004.007 4.903 5 5 0 01-2.258.085 5 5 0 004.671 3.477 10 10 0 01-6.177 2.13 14.1 14.1 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A10.025 10.025 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 w-6 h-6 flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="currentColor"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 w-6 h-6 flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.474-2.237-1.667-2.237-.909 0-1.45.613-1.687 1.213-.087.216-.11.517-.11.819v5.774h-3.554s.047-9.371 0-10.363h3.554v1.467c.457-.705 1.273-1.707 3.088-1.707 2.258 0 3.95 1.476 3.95 4.657v5.946zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.707 0-.968.77-1.708 1.957-1.708 1.187 0 1.914.74 1.915 1.708 0 .949-.771 1.707-1.957 1.707zm1.946 11.597H3.392V9.089h3.891v11.363zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Services Section */}
      <div>
        <h3 className="text-white text-lg font-semibold mb-6">Services</h3>
        <ul className="space-y-2">
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Inventory Management
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Point of Sale Solutions
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Customer Analytics
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Staff Training
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Omnichannel Retail
            </a>
          </li>
        </ul>
      </div>

      {/* Company Links Section */}
      <div>
        <h3 className="text-white text-lg font-semibold mb-6">Company</h3>
        <ul className="space-y-2">
          <li>
            <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Terms of Service
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Contact
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Section */}
      <div>
        <h3 className="text-white text-lg font-semibold mb-6">Get in Touch</h3>
        <div className="space-y-4">
          <div>
            <p className="text-gray-400 text-sm">Email</p>
            <a href="mailto:hello@retailbusiness.com" className="text-white hover:text-gray-300 transition-colors duration-300 text-sm font-medium">
              hello@retailbusiness.com
            </a>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Phone</p>
            <a href="tel:+1-555-123-4567" className="text-white hover:text-gray-300 transition-colors duration-300 text-sm font-medium">
              +1 (555) 123-4567
            </a>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Hours</p>
            <p className="text-white text-sm font-medium">Mon - Fri: 9AM - 6PM EST</p>
          </div>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="border-t border-gray-800 pt-8 mt-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-gray-400 text-sm">
          © 2025 Retail Business. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Accessibility
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Sitemap
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Cookie Settings
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}