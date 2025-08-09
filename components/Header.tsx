
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-black text-white relative z-50 border-b border-gray-800">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-3xl font-pacifico cursor-pointer">
              <span className="bg-gradient-to-r from-gray-300 via-gray-100 to-white bg-clip-text text-transparent">
                Luxury Jewelry
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/collections" className="hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap font-medium">
              Collections
            </Link>
            <Link href="/clover-collection" className="hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap font-medium">
              Clover Collection
            </Link>
            <Link href="/about" className="hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap font-medium">
              About Us
            </Link>
            <Link href="/testimonials" className="hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap font-medium">
              Testimonials
            </Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap font-medium">
              Contact
            </Link>
            <button className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-8 py-3 rounded-full hover:from-gray-200 hover:to-white transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap font-bold shadow-lg">
              Shop Now
            </button>
          </nav>

          <button 
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="ri-menu-line text-xl"></i>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <div className="flex flex-col space-y-4">
              <Link href="/collections" className="hover:text-gray-300 transition-colors cursor-pointer">
                Collections
              </Link>
              <Link href="/clover-collection" className="hover:text-gray-300 transition-colors cursor-pointer">
                Clover Collection
              </Link>
              <Link href="/about" className="hover:text-gray-300 transition-colors cursor-pointer">
                About Us
              </Link>
              <Link href="/testimonials" className="hover:text-gray-300 transition-colors cursor-pointer">
                Testimonials
              </Link>
              <Link href="/contact" className="hover:text-gray-300 transition-colors cursor-pointer">
                Contact
              </Link>
              <button className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-6 py-2 rounded-full hover:from-gray-200 hover:to-white transition-colors cursor-pointer whitespace-nowrap w-fit font-bold shadow-lg">
                Shop Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
