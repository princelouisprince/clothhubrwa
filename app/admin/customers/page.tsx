'use client'

import Link from 'next/link'
import { mockCustomers } from '@/lib/mockData'
import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminCustomersPage() {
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
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-transparent hover:border-lime-500 transition"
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
              className="text-sm uppercase tracking-widest py-4 border-b-2 border-lime-500 text-lime-500 transition"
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
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">CUSTOMERS</p>
          <h1 className="text-3xl font-bold">Customer List</h1>
        </div>

        {/* Customers Table */}
        <div className="bg-gray-900/50 border border-gray-800 rounded overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Name</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Email</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Phone</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Joined</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Orders</th>
                <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {mockCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4 font-bold text-sm">{customer.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{customer.email}</td>
                  <td className="px-6 py-4 text-sm">{customer.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{customer.joinedDate}</td>
                  <td className="px-6 py-4 text-sm">{customer.totalOrders}</td>
                  <td className="px-6 py-4 text-sm font-bold">FRW {customer.totalSpent.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
