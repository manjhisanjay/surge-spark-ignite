import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AuthForm from '../components/AuthForm';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SignUp() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');

  const handleSignUp = (form) => {
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setCurrentUser({ email: form.email });
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      <main className="container mx-auto px-4 md:px-6 py-20">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Join ai-seo-world</h1>
            <p className="text-gray-300">Create your account in seconds and start optimizing listings.</p>
          </motion.div>
          <AuthForm type="signup" onSubmit={handleSignUp} error={error} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex justify-center items-center gap-4 text-sm text-gray-400"
          >
            <Icon name="ShieldCheck" className="w-5 h-5 text-indigo-400" />
            <span>Secured by Stripe</span>
            <Icon name="Lock" className="w-4 h-4 text-gray-500" />
            <span>256-bit SSL</span>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}