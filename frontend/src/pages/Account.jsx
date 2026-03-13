import { useState } from 'react'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { faker } from '@faker-js/faker'
import { motion } from 'framer-motion'

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  email: () => faker.internet?.email?.() || 'user@example.com',
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  subscriptionStatus: () => faker.helpers?.arrayElement?.(['active', 'inactive', 'canceled']) || 'active',
  plan: () => faker.helpers?.arrayElement?.(['Starter', 'Growth', 'Enterprise']) || 'Starter'
}

const generateUser = () => ({
  id: fake.uuid(),
  email: fake.email(),
  fullName: fake.fullName(),
  avatar: fake.avatar(),
  createdAt: fake.recentDate(),
  subscriptionStatus: fake.subscriptionStatus(),
  plan: fake.plan()
})

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle
  return <LucideIcon {...props} />
}

function UserProfile({ user, onLogout }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 md:p-8"
    >
      <div className="flex items-center gap-4 mb-6">
        <img
          src={user.avatar}
          alt={user.fullName}
          className="w-20 h-20 rounded-full object-cover border-2 border-white/20"
          onError={(e) => (e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User')}
        />
        <div>
          <h2 className="text-2xl font-bold text-white">{user.fullName}</h2>
          <p className="text-gray-300">{user.email}</p>
          <p className="text-sm text-gray-400 mt-1">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <button
        onClick={onLogout}
        className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-600/20 text-red-300 border border-red-500/30 hover:bg-red-600/30 transition-all duration-300"
      >
        <Icon name="LogOut" className="w-4 h-4" />
        Logout
      </button>
    </motion.div>
  )
}

function SubscriptionInfo({ user }) {
  const statusColor = {
    active: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    inactive: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    canceled: 'bg-red-500/20 text-red-300 border border-red-500/30'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 md:p-8"
    >
      <h3 className="text-xl font-bold text-white mb-6">Subscription</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Plan</span>
          <span className="text-white font-semibold">{user.plan}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Status</span>
          <span className={`px-3 py-1 rounded-full text-sm ${statusColor[user.subscriptionStatus]}`}>
            {user.subscriptionStatus}
          </span>
        </div>
        <div className="pt-4 border-t border-white/10">
          <button className="w-full px-4 py-2 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300">
            Manage Subscription
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function ChangePassword() {
  const [form, setForm] = useState({ current: '', new: '', confirm: '' })
  const [message, setMessage] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.new !== form.confirm) return setMessage('Passwords do not match')
    setMessage('Password updated successfully')
    setForm({ current: '', new: '', confirm: '' })
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 md:p-8"
    >
      <h3 className="text-xl font-bold text-white mb-6">Change Password</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-300 mb-2">Current Password</label>
          <input
            type="password"
            name="current"
            value={form.current}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-2">New Password</label>
          <input
            type="password"
            name="new"
            value={form.new}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-2">Confirm New Password</label>
          <input
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        {message && (
          <p className={`text-sm ${message.includes('success') ? 'text-emerald-400' : 'text-red-400'}`}>{message}</p>
        )}
        <button
          type="submit"
          className="w-full px-4 py-2 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300"
        >
          Update Password
        </button>
      </form>
    </motion.div>
  )
}

export default function Account() {
  const [user] = useState(generateUser())

  const handleLogout = () => {
    window.location.href = '/login'
  }

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white mb-8"
        >
          Account Settings
        </motion.h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <UserProfile user={user} onLogout={handleLogout} />
          <SubscriptionInfo user={user} />
          <ChangePassword />
        </div>
      </div>
    </div>
  )
}