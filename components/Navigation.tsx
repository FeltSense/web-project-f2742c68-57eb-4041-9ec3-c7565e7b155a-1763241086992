'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-stone-200 z-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      {/* Logo/Brand */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">R</span>
        </div>
        <span className="text-lg font-semibold text-stone-900">Retail</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        <Link href="/" className="text-sm font-medium text-stone-700 hover:text-amber-600 transition-colors duration-200">
          Home
        </Link>
        <a href="#services" className="text-sm font-medium text-stone-700 hover:text-amber-600 transition-colors duration-200">
          Services
        </a>
        <a href="#contact" className="text-sm font-medium text-stone-700 hover:text-amber-600 transition-colors duration-200">
          Contact
        </a>
      </div>

      {/* CTA Button + Mobile Menu Trigger */}
      <div className="flex items-center gap-4">
        <button className="hidden md:inline-flex px-6 py-2 bg-gradient-to-r from-amber-600 to-orange-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-amber-600/20 transition-all duration-200 transform hover:scale-105">
          Get Started
        </button>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => document.getElementById('mobile-menu')?.classList.toggle('hidden')}
          className="md:hidden p-2 hover:bg-stone-100 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-stone-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    {/* Mobile Navigation */}
    <div id="mobile-menu" className="hidden md:hidden pb-4 border-t border-stone-200">
      <div className="flex flex-col gap-3 pt-4">
        <Link href="/" className="px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg transition-colors">
          Home
        </Link>
        <a href="#services" className="px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg transition-colors">
          Services
        </a>
        <a href="#contact" className="px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg transition-colors">
          Contact
        </a>
        <button className="mx-4 px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all duration-200">
          Get Started
        </button>
      </div>
    </div>
  </div>
</nav>
  );
}