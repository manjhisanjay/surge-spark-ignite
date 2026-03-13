import React, { useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AuthForm from '../components/AuthForm';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = (form) => {
    setError('');
    if (!form.email || !form.password) {
      setError('Email and password are required');
      return;
    }
    console.log('Login success:', form.email);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md mx-auto text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Welcome Back
          </h1>
          <p className="text-gray-300">
            Sign in to access your AI-powered SEO dashboard
          </p>
        </motion.div>
        <AuthForm type="login" onSubmit={handleLogin} error={error} />
        <div className="max-w-md mx-auto mt-8">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex items-center justify-center gap-3">
            <Icon name="ShieldCheck" className="w-6 h-6 text-indigo-400" />
            <span className="text-white/70 text-sm">
              Secured by Stripe & encrypted authentication
            </span>
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="h-48" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Login;