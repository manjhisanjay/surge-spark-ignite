import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Footer = lazy(() => import('../components/Footer'));

const features = [
  { icon: 'Zap', title: 'AI-Powered Optimization', text: 'Generate high-converting product titles and descriptions in seconds.' },
  { icon: 'TrendingUp', title: 'SEO Score Boost', text: 'Increase visibility with keyword-rich content tailored for Amazon & Shopify.' },
  { icon: 'Clock', title: 'Save Hours Weekly', text: 'Automate listing creation and focus on growing your business.' },
  { icon: 'Shield', title: 'Competitor Insights', text: 'Discover winning keywords and stay ahead of the market.' }
];

const benefits = [
  { title: 'Higher Rankings', text: 'Climb search results with optimized keywords and structured data.', img: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg' },
  { title: 'More Conversions', text: 'Persuasive copy that turns browsers into buyers.', img: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg' },
  { title: 'Cross-Platform Ready', text: 'Export listings for Amazon, Shopify, eBay, and more.', img: 'https://images.pexels.com/photos/6207729/pexels-photo-6207729.jpeg' }
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Amazon Seller', text: 'Increased my sales by 40% within two weeks. The AI suggestions are spot-on.' },
  { name: 'Mike Rodriguez', role: 'Shopify Store Owner', text: 'Saves me 5 hours per week. My listings now rank on page one consistently.' },
  { name: 'Emma Thompson', role: 'E-commerce Agency', text: 'Our clients love the results. ROI was visible from day one.' }
];

function Home() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />

      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              AI-Powered SEO for
              <span className="text-[#5E6AD2]"> E-Commerce</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
            >
              Generate high-converting, SEO-optimized product listings for Amazon, Shopify, and more—in seconds.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/signup"
                className="px-8 py-4 rounded-2xl bg-[#5E6AD2] hover:bg-[#4a58b8] text-white font-semibold text-lg transition-all duration-300 active:scale-95"
              >
                Start Free Trial
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-lg transition-all duration-300 active:scale-95"
              >
                View Pricing
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6"
              >
                <Icon name={f.icon} className="w-10 h-10 text-[#5E6AD2] mb-4" />
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-300">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for Sellers Like You</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Whether you're launching your first product or scaling to thousands, our AI adapts to your needs.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
              >
                <img
                  src={b.img}
                  alt={b.title}
                  className="w-full h-48 object-cover"
                  onError={(e) => (e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Benefit')}
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
                  <p className="text-gray-300">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Optimizing Today</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of sellers who trust ai-seo-world to power their listings.
            </p>
            <Link
              to="/signup"
              className="inline-block px-8 py-4 rounded-2xl bg-[#5E6AD2] hover:bg-[#4a58b8] text-white font-semibold text-lg transition-all duration-300 active:scale-95"
            >
              Start Free Trial
            </Link>
            <p className="text-gray-400 mt-4">14-day free trial • No credit card required</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by Sellers Worldwide</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              See why entrepreneurs choose ai-seo-world to grow their businesses.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6"
              >
                <Icon name="Quote" className="w-8 h-8 text-[#5E6AD2] mb-4" />
                <p className="text-gray-200 mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Home;