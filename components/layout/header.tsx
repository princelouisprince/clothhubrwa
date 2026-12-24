'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Heart, Search, User, ShoppingCart, Settings } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Top Banner */}
      <div className="w-full bg-black text-white py-2 text-xs border-b border-gray-900 overflow-hidden">
        <div className="flex items-center justify-center gap-8 animate-scroll whitespace-nowrap">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
            FREE DELIVERY IN KIGALI - ORDERS OVER FRW 200,000
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
            NEW DROP — ARCHIVE SS24 NOW LIVE
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
            MTN MoMo - AIRTEL MONEY - PAYPAL ACCEPTED
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
            FREE DELIVERY IN KIGALI - ORDERS OVER FRW 200,000
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="w-full bg-black text-white border-b border-gray-900 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1">
              <span className="text-xl font-bold">CLOTH HUB</span>
              <span className="text-xl font-bold text-lime-500">RW</span>
            </Link>

            {/* Navigation - Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                HOME
              </Link>
              <Link href="/about" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                ABOUT US
              </Link>
              <Link href="/contact" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                CONTACT
              </Link>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button className="hidden sm:block p-2 hover:text-lime-500 transition">
                <User size={20} />
              </button>
              <button className="hidden sm:block p-2 hover:text-lime-500 transition">
                <Settings size={20} />
              </button>
              <button className="hidden sm:block p-2 hover:text-lime-500 transition">
                <Search size={20} />
              </button>
              <Link href="/login" className="p-2 hover:text-lime-500 transition">
                <User size={20} />
              </Link>
              <Link href="/wishlist" className="p-2 hover:text-lime-500 transition">
                <Heart size={20} />
              </Link>
              <Link href="/shop" className="relative p-2 hover:text-lime-500 transition">
                <ShoppingCart size={20} />
                <span className="absolute top-0 right-0 w-4 h-4 bg-lime-500 text-black text-xs rounded-full flex items-center justify-center font-bold">0</span>
              </Link>
              <button 
                className="md:hidden p-2 hover:text-lime-500 transition"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
              <Link href="/" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                HOME
              </Link>
              <Link href="/about" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                ABOUT US
              </Link>
              <Link href="/contact" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
                CONTACT
              </Link>
            </nav>
          )}
        </div>
      </header>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </>
  )
}
