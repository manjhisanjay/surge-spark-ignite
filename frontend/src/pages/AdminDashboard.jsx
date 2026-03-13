import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AdminUserTable from '../components/AdminUserTable';
import AdminAnalyticsPanel from '../components/AdminAnalyticsPanel';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  avatar: () => 'https://placehold.co/40x40/e2e8f0/64748b?text=U',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (opts) => faker.number?.int?.(opts) || Math.floor(Math.random() * 1000),
  arrayElement: (arr) => faker.helpers?.arrayElement?.(arr) || arr[0]
};

const generateMockUsers = (count = 25) => {
  const statuses = ['active', 'inactive', 'suspended'];
  const subscriptions = ['Free', 'Starter', 'Pro', 'Enterprise'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    fullName: fake.fullName(),
    email: fake.email(),
    avatar: fake.avatar(),
    status: fake.arrayElement(statuses),
    subscription: fake.arrayElement(subscriptions),
    createdAt: fake.pastDate()
  }));
};

const generateMockAnalytics = () => ({
  totalUsers: fake.int({ min: 100, max: 999 }),
  activeSubscriptions: fake.int({ min: 50, max: 400 }),
  seoQueriesToday: fake.int({ min: 200, max: 1500 })
});

export default function AdminDashboard() {
  const [currentUser] = useState({ email: 'admin@ai-seo-world.com', role: 'admin' });
  const [users] = useState(() => generateMockUsers(25));
  const [analytics] = useState(() => generateMockAnalytics());

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="container mx-auto px-4 md:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-300">Monitor platform users, subscriptions, and analytics</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-12"
        >
          <AdminAnalyticsPanel analytics={analytics} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <AdminUserTable users={users} />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}