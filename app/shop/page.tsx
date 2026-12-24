'use client'

import { useState, useMemo } from 'react'
import { products, categories, brands } from '@/lib/mockData'
import { Heart, ChevronDown } from 'lucide-react'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [sizeFilter, setSizeFilter] = useState<string | null>(null)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [wishlist, setWishlist] = useState<string[]>([])

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (selectedCategory && product.category !== selectedCategory) return false
      if (selectedBrand && product.brand !== selectedBrand) return false
      if (selectedTag && product.tag !== selectedTag) return false
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false
      if (inStockOnly && product.stock === 0) return false
      return true
    })
  }, [selectedCategory, selectedBrand, selectedTag, priceRange, inStockOnly])

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const sizes = ['S', 'M', 'L', 'XL', 'One Size']
  const tags = ['NEW ARRIVALS', 'ARCHIVE', 'ESSENTIALS', 'LUXURY', 'TRENDING']

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">CATALOG</p>
            <h1 className="text-4xl font-bold">Shop All</h1>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">{filteredProducts.length} pieces</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <div className="space-y-8">
              {/* Category Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4">CATEGORY</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategory === null}
                      onChange={() => setSelectedCategory(null)}
                      className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                    />
                    <span className="text-sm">All Categories</span>
                  </label>
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                        className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                      />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4">BRAND</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrand === null}
                      onChange={() => setSelectedBrand(null)}
                      className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                    />
                    <span className="text-sm">All Brands</span>
                  </label>
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brand}
                        onChange={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                        className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                      />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Tag Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4">COLLECTION</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTag === null}
                      onChange={() => setSelectedTag(null)}
                      className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                    />
                    <span className="text-sm">All</span>
                  </label>
                  {tags.map(tag => (
                    <label key={tag} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTag === tag}
                        onChange={() => setSelectedTag(selectedTag === tag ? null : tag)}
                        className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                      />
                      <span className="text-sm">{tag}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4">PRICE</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min={0}
                    max={50000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-900 rounded appearance-none cursor-pointer accent-lime-500"
                  />
                  <div className="flex justify-between text-sm">
                    <span>FRW {priceRange[0].toLocaleString()}</span>
                    <span>FRW {priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Stock Filter */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 bg-gray-900 border border-gray-700 rounded"
                  />
                  <span className="text-sm">In stock only</span>
                </label>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map(product => (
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
                        fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                        stroke="white"
                      />
                    </button>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{product.category}</p>
                    <h3 className="font-bold text-sm mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-lime-500 font-bold text-sm">FRW {product.price.toLocaleString()}</p>
                      <span className="text-xs text-gray-400">{product.stock}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
