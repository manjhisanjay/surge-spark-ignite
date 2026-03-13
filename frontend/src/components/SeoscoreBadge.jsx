import React from 'react';
import { motion } from 'framer-motion';

const SEOScoreBadge = ({ seoScore }) => {
  const getScoreColor = (score) => {
    if (score >= 90) return { bg: 'bg-green-500/20', text: 'text-green-300', ring: 'ring-green-500/40' };
    if (score >= 70) return { bg: 'bg-yellow-500/20', text: 'text-yellow-300', ring: 'ring-yellow-500/40' };
    if (score >= 50) return { bg: 'bg-orange-500/20', text: 'text-orange-300', ring: 'ring-orange-500/40' };
    return { bg: 'bg-red-500/20', text: 'text-red-300', ring: 'ring-red-500/40' };
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Poor';
  };

  const { bg, text, ring } = getScoreColor(seoScore);
  const label = getScoreLabel(seoScore);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`inline-flex items-center gap-3 px-4 py-2 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/10 shadow-[0_8px_32px_rgba(94,106,210,0.2)] ${bg} ${ring}`}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5">
        <div className={`relative w-8 h-8 rounded-full ${bg} ${ring} ring-1`}>
          <div
            className={`absolute inset-0 rounded-full ${text} flex items-center justify-center text-xs font-semibold`}
          >
            {seoScore}
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-gray-300 uppercase tracking-wider">SEO Score</span>
        <span className={`text-sm font-medium ${text}`}>{label}</span>
      </div>
    </motion.div>
  );
};

export default SEOScoreBadge;