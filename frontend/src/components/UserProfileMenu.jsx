import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function UserProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2 text-white backdrop-blur-xl transition hover:bg-white/20"
      >
        <img
          src={user.avatar || 'https://placehold.co/32x32/e2e8f0/64748b?text=U'}
          alt="Avatar"
          className="h-8 w-8 rounded-full object-cover"
        />
        <span className="hidden font-['Inter'] text-sm md:block">{user.email}</span>
        <Icon name="ChevronDown" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-white/10 bg-[#0A0A0B]/80 p-2 shadow-lg backdrop-blur-xl"
          >
            <div className="mb-2 border-b border-white/10 px-3 pb-2">
              <p className="font-['Inter'] text-sm font-medium text-white">{user.fullName}</p>
              <p className="font-['Inter'] text-xs text-gray-300">{user.email}</p>
            </div>

            <Link
              to="/account"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white transition hover:bg-white/10"
            >
              <Icon name="Settings" className="h-4 w-4" />
              Account Settings
            </Link>

            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white transition hover:bg-white/10"
            >
              <Icon name="LayoutDashboard" className="h-4 w-4" />
              Dashboard
            </Link>

            <button
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-white transition hover:bg-white/10"
            >
              <Icon name="LogOut" className="h-4 w-4" />
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}