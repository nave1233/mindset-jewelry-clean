
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="text-4xl font-pacifico mb-6 block cursor-pointer">
              <span className="bg-gradient-to-r from-gray-300 via-gray-100 to-white bg-clip-text text-transparent">
                Luxury Jewelry
              </span>
            </Link>
            <p className="text-gray-300 leading-relaxed mb-8 text-lg">
              For over 30 years, we have been creating exceptional luxury jewelry pieces that celebrate life's most precious moments. Each piece in our collection represents the perfect harmony of traditional craftsmanship and contemporary design.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-gradient-to-r hover:from-gray-300 hover:to-gray-100 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 cursor-pointer">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-gradient-to-r hover:from-gray-300 hover:to-gray-100 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 cursor-pointer">
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-gradient-to-r hover:from-gray-300 hover:to-gray-100 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 cursor-pointer">
                <i className="ri-twitter-line text-xl"></i>
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-gradient-to-r hover:from-gray-300 hover:to-gray-100 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 cursor-pointer">
                <i className="ri-pinterest-line text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-300">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/collections" className="text-gray-300 hover:text-gray-100 transition-colors cursor-pointer text-lg">
                  All Collections
                </Link>
              </li>
              <li>
                <Link href="/clover-collection" className="text-gray-300 hover:text-gray-100 transition-colors cursor-pointer text-lg">
                  Four-Leaf Clover
                </Link>
              </li>
              <li>
                <Link href="/tennis-bracelets" className="text-gray-300 hover:text-gray-100 transition-colors cursor-pointer text-lg">
                  Tennis Bracelets
                </Link>
              </li>
              <li>
                <Link href="/necklaces" className="text-gray-300 hover:text-gray-100 transition-colors cursor-pointer text-lg">
                  Statement Necklaces
                </Link>
              </li>
              <li>
                <Link href="/custom-design" className="text-gray-300 hover:text-gray-100 transition-colors cursor-pointer text-lg">
                  Custom Design
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-300">Customer Care</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-phone-line text-gray-300"></i>
                </div>
                <span className="text-gray-300 text-lg">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-mail-line text-gray-300"></i>
                </div>
                <span className="text-gray-300 text-lg">concierge@luxuryjewelry.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 flex items-center justify-center mt-1">
                  <i className="ri-map-pin-line text-gray-300"></i>
                </div>
                <div className="text-gray-300 text-lg">
                  <div>123 Diamond Avenue</div>
                  <div>New York, NY 10001</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-lg mb-4 md:mb-0">
            © 2024 Luxury Jewelry. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <Link href="/privacy" className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
              Terms of Service
            </Link>
            <Link href="/warranty" className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
              Warranty
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
