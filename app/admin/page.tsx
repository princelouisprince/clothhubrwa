'use client'

import Link from 'next/link'
import { Package, Users, BarChart3, MapPin, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn')
    localStorage.removeItem('adminEmail')
    router.push('/')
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
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-lime-500 text-lime-500 transition"
            >
              DASHBOARD
            </Link>
            <Link
              href="/admin/products"
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">DASHBOARD</p>
        <h1 className="text-4xl font-bold mb-12">Welcome to Admin</h1>
        <p className="text-gray-400 mb-12">Manage your Cloth Hub RW store</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Products Card */}
          <Link href="/admin/products" className="group">
            <div className="bg-gray-900/50 border border-gray-800 rounded p-8 hover:border-lime-500 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Total</p>
                  <p className="text-2xl font-bold">124</p>
                </div>
                <Package className="text-lime-500" size={32} />
              </div>
              <p className="text-sm text-gray-400">Products</p>
              <p className="text-xs text-gray-600 mt-2">Manage inventory, add/edit/delete products</p>
            </div>
          </Link>

          {/* Customers Card */}
          <Link href="/admin/customers" className="group">
            <div className="bg-gray-900/50 border border-gray-800 rounded p-8 hover:border-lime-500 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Total</p>
                  <p className="text-2xl font-bold">2,456</p>
                </div>
                <Users className="text-lime-500" size={32} />
              </div>
              <p className="text-sm text-gray-400">Customers</p>
              <p className="text-xs text-gray-600 mt-2">View customer information and history</p>
            </div>
          </Link>

          {/* Analytics Card */}
          <Link href="/admin/analytics" className="group">
            <div className="bg-gray-900/50 border border-gray-800 rounded p-8 hover:border-lime-500 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Revenue</p>
                  <p className="text-2xl font-bold">FRW 5.2M</p>
                </div>
                <BarChart3 className="text-lime-500" size={32} />
              </div>
              <p className="text-sm text-gray-400">Analytics</p>
              <p className="text-xs text-gray-600 mt-2">View sales analytics and reports</p>
            </div>
          </Link>

          {/* Locations Card */}
          <Link href="/admin/locations" className="group">
            <div className="bg-gray-900/50 border border-gray-800 rounded p-8 hover:border-lime-500 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Stores</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
                <MapPin className="text-lime-500" size={32} />
              </div>
              <p className="text-sm text-gray-400">Locations</p>
              <p className="text-xs text-gray-600 mt-2">View customer locations</p>
            </div>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
          <h2 className="text-xl font-bold mb-6">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Orders Today</p>
              <p className="text-2xl font-bold">12</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Revenue Today</p>
              <p className="text-2xl font-bold">FRW 450K</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Low Stock Items</p>
              <p className="text-2xl font-bold text-orange-500">3</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">New Customers</p>
              <p className="text-2xl font-bold">8</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
