'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Service', href: '#' },
    { label: 'Portfolio', href: '#' },
    { label: 'Berita', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  return (
    <nav
      className={`fixed top-0 left-1/2 transform -translate-x-1/2 z-50 max-w-6xl w-full transition-all duration-500 ease-in-out mt-4 mx-auto px-8 py-6 ${
        isScrolled
          ? 'rounded-2xl border-b border-gray-200 bg-white/80 backdrop-blur-xl shadow-xl'
          : 'rounded-none border-b border-transparent bg-white shadow-none'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className={`flex items-center gap-2 font-bold transition-all duration-500 ${
          isScrolled ? 'text-xl' : 'text-2xl'
        }`}>
          <div className={`rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center transition-all duration-500 ${
            isScrolled ? 'w-7 h-7' : 'w-8 h-8'
          }`}>
            <span className="text-white font-bold text-sm">K</span>
          </div>
          <span className="text-gray-800">odehana</span>
        </Link>

        {/* Desktop Navigation */}
        <div className={`hidden md:flex items-center transition-all duration-500 ${
          isScrolled ? 'gap-6' : 'gap-8'
        }`}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-gray-600 hover:text-gray-900 transition-all duration-300 font-medium ${
                isScrolled ? 'text-xs' : 'text-sm'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
