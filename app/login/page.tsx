'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('you@email.com')
  const [password, setPassword] = useState('········')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userEmail', email)
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center py-12">
      <div className="w-full max-w-md px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">MEMBERS</p>
          <h1 className="text-4xl font-bold mb-2">Sign In</h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
              placeholder="you@email.com"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">PASSWORD</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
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
            SIGN IN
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
          CONTINUE WITH GOOGLE
        </button>

        <div className="mt-8 flex items-center justify-between gap-4">
          <Link href="/register" className="text-sm hover:text-lime-500 transition">
            Create account
          </Link>
          <button type="button" className="text-sm hover:text-lime-500 transition">
            Forgot password?
          </button>
        </div>
      </div>
    </main>
  )
}
