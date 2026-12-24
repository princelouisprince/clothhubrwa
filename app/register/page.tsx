'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('Liam')
  const [email, setEmail] = useState('name@example.com')
  const [password, setPassword] = useState('········')
  const [showPassword, setShowPassword] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock register
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userEmail', email)
    localStorage.setItem('userName', fullName)
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center py-12">
      <div className="w-full max-w-md px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2">Join ClothHub</h1>
          <p className="text-sm text-gray-400">Fill in your credentials to get started</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
              placeholder="Liam"
              required
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
              placeholder="name@example.com"
              required
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 bottom-2 text-gray-400 hover:text-white transition"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-bold text-sm py-3 mt-8 hover:bg-gray-200 transition"
          >
            Create Account
          </button>
        </form>

        <div className="my-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-black text-gray-400">OR</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-white text-black font-bold text-sm py-3 hover:bg-gray-200 transition">
          Continue with Google
        </button>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-white hover:text-lime-500 transition font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
