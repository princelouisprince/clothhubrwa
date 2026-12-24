'use client'

import { Heart } from 'lucide-react'
import { products } from '@/lib/mockData'
import { useState } from 'react'

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<string[]>(['1', '4', '7'])

  const wishlistProducts = products.filter(p => wishlist.includes(p.id))

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-12">Your Wishlist</h1>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg mb-8">Your wishlist is empty</p>
            <a href="/shop" className="bg-white text-black font-bold text-sm px-8 py-3 hover:bg-gray-200 transition inline-block">
              CONTINUE SHOPPING
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {wishlistProducts.map(product => (
              <div key={product.id} className="group">
                <div className="relative bg-gray-900 rounded overflow-hidden h-48 md:h-56 mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                    <span className="text-center text-gray-700 text-xs px-2 font-bold">{product.name}</span>
                  </div>
                  {product.tag && (
                    <div className="absolute top-2 left-2 bg-lime-500 text-black text-xs font-bold px-2 py-1 rounded">
                      {product.tag}
                    </div>
                  )}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black transition"
                  >
                    <Heart
                      size={16}
                      fill="currentColor"
                      stroke="white"
                    />
                  </button>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{product.category}</p>
                  <h3 className="font-bold text-sm mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-lime-500 font-bold text-sm">FRW {product.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
