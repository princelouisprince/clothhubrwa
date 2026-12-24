'use client'

import Link from 'next/link'
import { useState } from 'react'
import { products } from '@/lib/mockData'
import { Edit2, Trash2, Plus, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminProductsPage() {
  const router = useRouter()
  const [productsList, setProductsList] = useState(products)
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn')
    localStorage.removeItem('adminEmail')
    router.push('/')
  }

  const handleDelete = (id: string) => {
    setProductsList(productsList.filter(p => p.id !== id))
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Admin Header */}
      <header className="bg-black border-b border-gray-900 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-lg font-bold">CLOTH HUB</span>
              <span className="text-lg font-bold text-lime-500">RW</span>
            </Link>
            <div className="flex items-center gap-6">
              <span className="text-sm text-gray-400">princelouisprince@gmail.com</span>
              <button
                onClick={handleLogout}
                className="text-sm uppercase tracking-widest hover:text-lime-500 transition flex items-center gap-2"
              >
                <LogOut size={16} />
                LOGOUT
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Navigation */}
      <nav className="bg-black border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link
              href="/admin"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
            >
              DASHBOARD
            </Link>
            <Link
              href="/admin/products"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-lime-500 text-lime-500 transition"
            >
              PRODUCTS
            </Link>
            <Link
              href="/admin/customers"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
            >
              CUSTOMERS
            </Link>
            <Link
              href="/admin/analytics"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
            >
              ANALYTICS
            </Link>
            <Link
              href="/admin/locations"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
            >
              LOCATIONS
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">INVENTORY</p>
            <h1 className="text-3xl font-bold">Products ({productsList.length})</h1>
          </div>
          <button className="bg-lime-500 text-black font-bold text-sm px-6 py-3 hover:bg-lime-400 transition flex items-center gap-2">
            <Plus size={18} />
            ADD PRODUCT
          </button>
        </div>

        {/* Products Table */}
        <div className="bg-gray-900/50 border border-gray-800 rounded overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">IMG</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">PRODUCT</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">CATEGORY</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">BRAND</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">PRICE</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">STOCK</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {productsList.map((product) => (
                <tr key={product.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4">
                    <div className="w-10 h-10 bg-gray-800 rounded"></div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-sm">{product.name}</p>
                      <p className="text-xs text-gray-400 mt-1">New Arrivals · S, L, XL</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{product.category}</td>
                  <td className="px-6 py-4 text-sm">{product.brand}</td>
                  <td className="px-6 py-4 text-sm font-bold">FRW {product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:text-lime-500 transition">
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 hover:text-red-500 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
