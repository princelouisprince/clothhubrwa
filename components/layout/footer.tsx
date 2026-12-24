'use client'

import Link from 'next/link'
import { Share2, Send, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1">
              <span>CLOTH HUB</span>
              <span className="text-lime-500">RW</span>
            </h3>
            <p className="text-sm text-gray-400">
              Luxury streetwear & archive fashion. Curated in Kigali for the underground.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="p-2 hover:text-lime-500 transition">
                <Share2 size={20} />
              </Link>
              <Link href="#" className="p-2 hover:text-lime-500 transition">
                <Send size={20} />
              </Link>
              <Link href="#" className="p-2 hover:text-lime-500 transition">
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-400">SHOP</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-sm hover:text-lime-500 transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?sort=new" className="text-sm hover:text-lime-500 transition">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/shop?category=archive" className="text-sm hover:text-lime-500 transition">
                  Archive Pieces
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm hover:text-lime-500 transition">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-sm hover:text-lime-500 transition">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-400">VISIT</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-1.5 flex-shrink-0"></span>
                <span className="text-sm">chiq 2nd floor Ave, Downtown, Kigali, Rwanda</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-1.5 flex-shrink-0"></span>
                <span className="text-sm">+250 781 642 126</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-1.5 flex-shrink-0"></span>
                <span className="text-sm">clothhubrw@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-1.5 flex-shrink-0"></span>
                <span className="text-sm">Mon–Sat · 7:00 – 21:00</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-400">NEWSLETTER</h4>
            <p className="text-sm text-gray-400 mb-4">First access to drops & archive restocks.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 bg-gray-900 text-white text-sm px-3 py-2 border border-gray-800 focus:outline-none focus:border-lime-500 transition"
              />
              <button className="bg-lime-500 text-black font-bold text-sm px-4 py-2 hover:bg-lime-400 transition">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 border-t border-gray-900 pt-8">
          <div className="flex gap-4">
            <Link href="/" className="hover:text-lime-500 transition">Home</Link>
            <Link href="/contact" className="hover:text-lime-500 transition">Contact</Link>
            <Link href="/about" className="hover:text-lime-500 transition">About Us</Link>
            <Link href="/admin" className="hover:text-lime-500 transition">Admin Panel</Link>
          </div>
          <p>© 2026 CLOTH HUB RW · All rights reserved.</p>
          <div className="flex gap-2">
            <span>MTN MoMo</span>
            <span>·</span>
            <span>Airtel Money</span>
            <span>·</span>
            <span>PayPal</span>
            <span>·</span>
            <span>Visa</span>
            <span>·</span>
            <span>Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
