import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    interval: 'month',
    description: 'Perfect for solo entrepreneurs launching their first store.',
    features: [
      '50 AI listings per month',
      'Amazon & Shopify export',
      'Basic keyword insights',
      'Email support',
      '1 user seat'
    ],
    cta: 'Start Free Trial',
    popular: false
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 79,
    interval: 'month',
    description: 'Ideal for growing brands scaling across multiple channels.',
    features: [
      '250 AI listings per month',
      'All platform exports',
      'Advanced keyword insights',
      'Competitor analysis',
      'Priority chat support',
      '3 user seats',
      'A/B testing tools'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    interval: 'month',
    description: 'Built for agencies and high-volume merchants.',
    features: [
      'Unlimited AI listings',
      'All platform exports',
      'Real-time keyword alerts',
      'White-label reports',
      'Dedicated account manager',
      'Unlimited user seats',
      'API access',
      'Custom integrations'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

function PricingTable({ onSelect }) {
  return (
    <section className="py-24 bg-[#050506] font-['Inter']">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose the plan that fits your scale. Upgrade or downgrade anytime.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? 'ring-2 ring-[#5E6AD2] scale-105'
                  : 'ring-1 ring-white/10 hover:ring-white/20'
              }`}
            >
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
              <div className="relative p-8">
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-[#5E6AD2] text-white text-xs font-semibold px-3 py-1 rounded-bl-2xl">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-300 mb-6">{plan.description}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400 ml-2">/ {plan.interval}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Icon name="Check" className="w-5 h-5 text-[#5E6AD2] mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-200">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onSelect?.(plan)}
                  className={`w-full py-3 rounded-2xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#5E6AD2] text-white hover:bg-[#4a58b8] active:scale-95'
                      : 'bg-white/10 text-white hover:bg-white/20 active:scale-95'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-2">All plans include a 14-day free trial. No credit card required.</p>
          <p className="text-gray-500 text-sm">Need a custom plan? <a href="mailto:sales@ai-seo-world.com" className="text-[#5E6AD2] hover:underline">Contact our sales team</a>.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default PricingTable;