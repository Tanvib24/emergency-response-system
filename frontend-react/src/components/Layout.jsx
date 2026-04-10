import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Icons.Home, label: 'Home' },
    { path: '/emergency', icon: Icons.Ambulance, label: 'Emergency' },
    { path: '/dashboard', icon: Icons.BarChart, label: 'Dashboard' },
    { path: '/about', icon: Icons.Info, label: 'About' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card m-4 p-4 sticky top-4 z-50"
      >
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-danger-500 to-danger-600 p-3 rounded-xl">
              <Icons.Ambulance className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                Emergency Response
              </h1>
              <p className="text-xs text-gray-500">Fast. Reliable. Life-saving.</p>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-lg'
                      : 'hover:bg-primary-50 text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu */}
          <div className="md:hidden flex space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`p-2 rounded-lg ${
                    isActive ? 'bg-primary-500 text-white' : 'text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 pb-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="glass-card m-4 p-6 text-center">
        <p className="text-sm text-gray-600">
          Built with AWS Lambda, DynamoDB, React, and Three.js
        </p>
        <p className="text-xs text-gray-400 mt-1">
          © 2026 Emergency Response System. Saving lives, one call at a time.
        </p>
      </footer>
    </div>
  );
}
