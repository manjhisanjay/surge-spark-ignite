import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import SeoForm from '../components/SeoForm';
import SeoResultPanel from '../components/SeoResultPanel';
import Header from '../components/Header';
import Footer from '../components/Footer';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  int: (opts = { min: 60, max: 98 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 38) + 60,
  words: (count = 3) => faker.lorem?.words?.(count) || 'keyword phrase',
  sentence: () => faker.lorem?.sentence?.() || 'Optimized bullet point highlighting key product benefits.'
};

const generateMockResult = () => ({
  seoScore: fake.int(),
  optimizedTitle: `${fake.words(2)} ${fake.words(3)} - Premium Quality & Fast Shipping`,
  bulletPoints: Array.from({ length: 5 }, () => fake.sentence()),
  aiKeywords: Array.from({ length: 8 }, () => fake.words(2)),
  competitorKeywords: Array.from({ length: 6 }, () => fake.words(2))
});

export default function Dashboard() {
  const [currentUser] = useState(() => ({ email: fake.email(), subscription_status: 'premium' }));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSeoSubmit = async ({ title, description }) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setResult(generateMockResult());
    setLoading(false);
  };

  const handleExportCSV = () => {
    const csv = `SEO Score,${result.seoScore}\nOptimized Title,"${result.optimizedTitle}"\nBullet Points\n${result.bulletPoints.join('\n')}\nAI Keywords\n${result.aiKeywords.join('\n')}\nCompetitor Keywords\n${result.competitorKeywords.join('\n')}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'seo-analysis.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header currentUser={currentUser} onLogout={() => window.location.href = '/'} />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Dashboard</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Optimize your Amazon and Shopify listings with AI-powered SEO insights.</p>
        </motion.div>

        <SeoForm onSubmit={handleSeoSubmit} loading={loading} />

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12"
          >
            <SeoResultPanel
              seoScore={result.seoScore}
              optimizedTitle={result.optimizedTitle}
              bulletPoints={result.bulletPoints}
              aiKeywords={result.aiKeywords}
              competitorKeywords={result.competitorKeywords}
              onExportCSV={handleExportCSV}
            />
          </motion.div>
        )}
      </main>
      <Footer />
    </div>
  );
}