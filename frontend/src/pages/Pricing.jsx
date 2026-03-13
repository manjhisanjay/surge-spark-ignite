import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import PricingTable from '../components/PricingTable';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Pricing() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Unlock AI-Powered SEO
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Generate high-converting, search-optimized product listings in seconds. No credit card required to start.
          </p>
        </motion.div>
        <PricingTable />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/10">
            <Icon name="ShieldCheck" className="w-6 h-6 text-indigo-400" />
            <span className="text-gray-300">Secured by Stripe</span>
            <img
              src="https://images.pexels.com/photos/9949426/pexels-photo-9949426.jpeg"
              alt="Stripe"
              className="h-6"
              onError={(e) => (e.target.src = 'https://placehold.co/100x24/e2e8f0/64748b?text=Stripe')}
            />
          </div>
        </motion.div>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Pricing;