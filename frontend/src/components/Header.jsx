import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Header({ currentUser, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Pricing', route: '/pricing' },
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Account', route: '/account' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#050506]/60 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-white font-['Inter']"
          >
            ai-seo-world
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-2xl font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10 text-white shadow-indigo-500/20 shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-300 text-sm">{currentUser.email}</span>
                <button
                  onClick={onLogout}
                  className="px-4 py-2 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-2xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-2xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="Toggle menu"
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.route}
                  to={link.route}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 mt-2 border-t border-white/10">
                {currentUser ? (
                  <div className="flex flex-col gap-3">
                    <span className="px-4 text-gray-300 text-sm">{currentUser.email}</span>
                    <button
                      onClick={() => {
                        onLogout();
                        setMobileOpen(false);
                      }}
                      className="mx-4 px-4 py-2 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-2xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="mx-4 px-4 py-3 rounded-2xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:scale-95 transition-all duration-300"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;