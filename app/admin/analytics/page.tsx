'use client'

import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminAnalyticsPage() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn')
    localStorage.removeItem('adminEmail')
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-black text-white">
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

      <nav className="bg-black border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition">DASHBOARD</Link>
            <Link href="/admin/products" className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition">PRODUCTS</Link>
            <Link href="/admin/customers" className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition">CUSTOMERS</Link>
            <Link href="/admin/analytics" className="text-sm uppercase tracking-widest py-4 border-b-2 border-lime-500 text-lime-500 transition">ANALYTICS</Link>
            <Link href="/admin/locations" className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition">LOCATIONS</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">ANALYTICS</p>
        <h1 className="text-3xl font-bold mb-12">Sales Analytics & Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
            <h3 className="font-bold mb-4">Revenue This Month</h3>
            <p className="text-4xl font-bold text-lime-500">FRW 5.2M</p>
            <p className="text-sm text-gray-400 mt-2">+12% from last month</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
            <h3 className="font-bold mb-4">Total Orders</h3>
            <p className="text-4xl font-bold">256</p>
            <p className="text-sm text-gray-400 mt-2">+8% from last month</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
            <h3 className="font-bold mb-4">Average Order Value</h3>
            <p className="text-4xl font-bold">FRW 20.3K</p>
            <p className="text-sm text-gray-400 mt-2">+5% from last month</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
            <h3 className="font-bold mb-4">Conversion Rate</h3>
            <p className="text-4xl font-bold">3.8%</p>
            <p className="text-sm text-gray-400 mt-2">+0.2% from last month</p>
          </div>
        </div>
      </div>
    </main>
  )
}
