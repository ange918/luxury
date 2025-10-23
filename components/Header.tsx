'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-3xl font-serif font-bold text-luxury-navy-dark">
                Ocean Luxe
              </span>
              <span className="ml-2 text-xl font-sans font-light text-luxury-gold">
                Charter
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
            >
              Accueil
            </Link>
            <Link
              href="/#yachts"
              className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
            >
              Nos Yachts
            </Link>
            <Link
              href="/blog"
              className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
            >
              Contact
            </Link>
            <Link
              href="/#contact"
              className="bg-luxury-gold hover:bg-opacity-90 text-white px-6 py-2.5 rounded-md font-semibold transition-all shadow-md hover:shadow-lg"
            >
              Réserver
            </Link>
          </div>

          <button
            className="md:hidden text-luxury-navy"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <Link
              href="/"
              className="block py-2 text-luxury-navy hover:text-luxury-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/#yachts"
              className="block py-2 text-luxury-navy hover:text-luxury-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nos Yachts
            </Link>
            <Link
              href="/blog"
              className="block py-2 text-luxury-navy hover:text-luxury-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="block py-2 text-luxury-navy hover:text-luxury-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/#contact"
              className="block mt-2 bg-luxury-gold text-white px-6 py-2.5 rounded-md font-semibold text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Réserver
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
