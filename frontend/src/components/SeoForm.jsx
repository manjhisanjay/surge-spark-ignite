import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

function SeoForm({ onSubmit, loading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Product title is required';
    if (!description.trim()) newErrors.description = 'Product description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ title, description });
    }
  };

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-3xl mx-auto p-8 md:p-12"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-500/10" />
        <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-white/10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl md:text-4xl font-['Inter'] font-bold text-white mb-2"
          >
            Generate SEO-Optimized Listing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-gray-300 mb-8"
          >
            Enter your product details to receive AI-powered keyword suggestions and competitor insights.
          </motion.p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <label htmlFor="title" className="block text-sm font-medium text-white mb-2">
                Product Title
              </label>
              <div className="relative">
                <Icon
                  name="Tag"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                />
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Wireless Noise-Cancelling Headphones"
                  className={`w-full pl-12 pr-4 py-3 bg-white/10 border rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 ${
                    errors.title ? 'border-red-500' : 'border-white/20'
                  }`}
                />
              </div>
              {errors.title && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-2 text-sm text-red-400"
                >
                  {errors.title}
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <label htmlFor="description" className="block text-sm font-medium text-white mb-2">
                Product Description
              </label>
              <div className="relative">
                <Icon
                  name="FileText"
                  className="absolute left-4 top-6 w-5 h-5 text-gray-400"
                />
                <textarea
                  id="description"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your product features, benefits, and target audience..."
                  className={`w-full pl-12 pr-4 py-3 bg-white/10 border rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition-all duration-300 ${
                    errors.description ? 'border-red-500' : 'border-white/20'
                  }`}
                />
              </div>
              {errors.description && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-2 text-sm text-red-400"
                >
                  {errors.description}
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex items-center justify-between pt-4"
            >
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Icon name="Sparkles" className="w-4 h-4" />
                <span>Powered by AI analysis</span>
              </div>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                  loading
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40'
                }`}
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Icon name="Rocket" className="w-4 h-4" />
                    <span>Generate SEO Content</span>
                  </div>
                )}
              </motion.button>
            </motion.div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default SeoForm;