'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h1 className="text-4xl font-bold mb-8">Get in Touch</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-400 block mb-3">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent text-white text-sm px-0 py-2 border-b border-gray-700 focus:outline-none focus:border-lime-500 transition resize-none"
                  placeholder="Your message"
                  rows={5}
                  required
                />
              </div>
              <button type="submit" className="bg-lime-500 text-black font-bold text-sm px-8 py-3 hover:bg-lime-400 transition">
                SEND MESSAGE
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="text-lime-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Address</h3>
                  <p className="text-gray-400">chiq 2nd floor Ave, Downtown, Kigali, Rwanda</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-4 mb-4">
                <Phone className="text-lime-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Phone</h3>
                  <p className="text-gray-400">+250 781 642 126</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-4 mb-4">
                <Mail className="text-lime-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Email</h3>
                  <p className="text-gray-400">clothhubrw@gmail.com</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-4 mb-4">
                <Clock className="text-lime-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Hours</h3>
                  <p className="text-gray-400">Monday – Saturday</p>
                  <p className="text-gray-400">7:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
