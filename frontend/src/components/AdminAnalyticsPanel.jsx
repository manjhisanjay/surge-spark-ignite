import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const variants = {
  card: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  },
  icon: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { delay: 0.2, duration: 0.6 } }
  },
  number: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay: 0.4, duration: 0.6 } }
  }
};

export default function AdminAnalyticsPanel({ analytics }) {
  const cards = [
    {
      label: 'Total Users',
      value: analytics?.totalUsers || 0,
      icon: 'Users',
      color: 'bg-indigo-500/10 text-indigo-300'
    },
    {
      label: 'Active Subscriptions',
      value: analytics?.activeSubscriptions || 0,
      icon: 'CreditCard',
      color: 'bg-emerald-500/10 text-emerald-300'
    },
    {
      label: 'SEO Queries Today',
      value: analytics?.seoQueriesToday || 0,
      icon: 'Search',
      color: 'bg-amber-500/10 text-amber-300'
    }
  ];

  return (
    <section className="w-full font-['Inter']">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            variants={variants.card}
            initial="initial"
            animate="animate"
            whileHover={{ scale: 1.02 }}
            className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">{c.label}</p>
                <motion.p
                  variants={variants.number}
                  initial="initial"
                  animate="animate"
                  className="mt-2 text-3xl font-semibold text-white"
                >
                  {c.value.toLocaleString()}
                </motion.p>
              </div>
              <motion.div
                variants={variants.icon}
                initial="initial"
                animate="animate"
                className={`flex items-center justify-center w-12 h-12 rounded-2xl ${c.color}`}
              >
                <Icon name={c.icon} className="w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}