'use client'

import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminLocationsPage() {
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
            <Link href="/admin/analytics" className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition">ANALYTICS</Link>
            <Link href="/admin/locations" className="text-sm uppercase tracking-widest py-4 border-b-2 border-lime-500 text-lime-500 transition">LOCATIONS</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">LOCATIONS</p>
        <h1 className="text-3xl font-bold mb-12">View customer locations</h1>

        <div className="bg-gray-900/50 border border-gray-800 rounded p-8">
          <h3 className="font-bold mb-6 text-lg">Store Location</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Address</p>
              <p className="text-lg font-bold">chiq 2nd floor Ave, Downtown, Kigali, Rwanda</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Phone</p>
              <p className="text-lg">+250 781 642 126</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Hours</p>
              <p className="text-lg">Mon–Sat · 7:00 – 21:00</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
