'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { products } from '@/lib/mockData'
import { useState } from 'react'

export default function Home() {
  const [wishlist, setWishlist] = useState<string[]>([])

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const topSellers = products.slice(0, 2)
  const topSales = products.slice(2, 8)

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen md:h-[600px] bg-black overflow-hidden">
        <div className="absolute inset-0 flex items-center">
          {/* Left Content */}
          <div className="relative z-10 w-full md:w-1/2 px-8 md:px-16 py-16 md:py-0 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">BY LIAM</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
              Authentic<br />
              <span className="italic text-gray-500">Affordable</span><br />
              Merch.
            </h1>
            <p className="text-gray-400 text-sm mb-8 max-w-md">
              We sell luxury clothes street clothes and also designs.
            </p>
            <div className="flex gap-4">
              <Link href="/shop" className="bg-white text-black font-bold text-sm px-8 py-3 hover:bg-gray-200 transition">
                SHOP THE DROP →
              </Link>
              <button className="border border-white text-white font-bold text-sm px-8 py-3 hover:bg-white hover:text-black transition">
                VIEW ARCHIVE
              </button>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="hidden md:flex absolute right-0 top-0 h-full w-1/2 gap-4 p-8">
            <div className="flex-1 bg-gradient-to-br from-green-900 to-black rounded overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-gray-700 mb-2">oth</div>
                <div className="text-4xl font-bold text-gray-700">b Rda</div>
                <div className="text-gray-700 text-sm mt-2">in Style.</div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex-1 bg-gray-800 rounded overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop"
                  alt="Fashion"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 bg-white rounded p-4 flex flex-col justify-center">
                <p className="text-black font-bold text-sm mb-2">For the Authentic<br />& Affordable merch</p>
                <p className="text-xs text-red-600 font-bold">Isn&apos;t just merch it&apos;s a lifestyle. Real style,<br />everyday comfort, no hype prices.</p>
                <div className="mt-4 flex items-center gap-2 text-black text-xs">
                  <span>📱 +250 781 642 126</span>
                </div>
                <div className="mt-2 w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                  QR
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="bg-black border-t border-b border-gray-900 py-6 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 whitespace-nowrap md:whitespace-normal flex-wrap md:flex-nowrap justify-center md:justify-start">
          {['T-SHIRTS', 'HOODIES', 'SWEATPANTS', 'DENIM', 'CAPS', 'GLASSES', 'NECKLACES', 'ACCESSORIES'].map(category => (
            <Link
              key={category}
              href={`/shop?category=${category.toLowerCase()}`}
              className="text-xs uppercase tracking-widest hover:text-lime-500 transition"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold">Top Selling T-Shirts</h2>
          <Link href="/shop" className="text-sm uppercase tracking-widest hover:text-lime-500 transition">
            SEE MORE →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topSellers.map(product => (
            <div key={product.id} className="group relative">
              <div className="relative bg-gray-900 rounded overflow-hidden h-96">
                <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gray-700 mb-4">{product.name}</div>
                  </div>
                </div>
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-lime-500 text-black text-xs font-bold px-3 py-1 rounded">
                    {product.tag}
                  </div>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black transition"
                >
                  <Heart
                    size={20}
                    fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                    stroke="white"
                  />
                </button>
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{product.brand}</p>
                <h3 className="font-bold mb-2">{product.name}</h3>
                <p className="text-lime-500 font-bold">FRW {product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Sales in Kigali */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Top sales in Kigali</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-12">
          {topSales.map(product => (
            <div key={product.id} className="group relative">
              <div className="bg-gray-900 rounded overflow-hidden h-40 relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                  <span className="text-gray-700 font-bold text-center px-2 text-xs">{product.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visit Store Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">FLAGSHIP</p>
            <h2 className="text-4xl font-bold mb-8">Visit the Store.</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-sm">chiq 2nd floor Ave, Downtown Kigali, Rwanda</p>
                  <p className="text-xs text-gray-400 mt-1">Hours: Monday – Saturday 7:00 - 21:00</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                <p className="text-sm">+250 781 642 126</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="bg-white text-black font-bold text-sm px-8 py-3 hover:bg-gray-200 transition">
                GET DIRECTIONS
              </button>
              <button className="border border-white text-white font-bold text-sm px-8 py-3 hover:bg-white hover:text-black transition">
                BOOK APPOINTMENT
              </button>
            </div>
          </div>
          <div className="bg-gray-900 rounded h-96 flex items-center justify-center">
            <div className="text-center text-gray-700">
              <p className="text-sm font-bold">Map Placeholder</p>
              <p className="text-xs mt-2">Downtown Kigali Location</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
