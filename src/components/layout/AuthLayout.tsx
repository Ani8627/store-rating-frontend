import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '@/store';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (user) {
    // Redirect based on role if already logged in
    switch (user.role) {
      case 'ADMIN': return <Navigate to="/admin" replace />;
      case 'STORE_OWNER': return <Navigate to="/owner" replace />;
      case 'USER': return <Navigate to="/user" replace />;
      default: return <Navigate to="/" replace />;
    }
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-[480px] xl:w-[560px] border-r border-border bg-card/50">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight mb-8">
            <Star className="w-8 h-8 fill-current" />
            <span>RateApp</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>

      {/* Right side - Image/Decoration */}
      <div className="hidden lg:flex flex-1 relative bg-zinc-900 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-900/20 z-0" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0" />
        
        <div className="relative z-10 max-w-lg text-center px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl font-bold text-white mb-6 tracking-tight"
          >
            Premium Store Ratings & Analytics
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg text-zinc-300"
          >
            Join thousands of businesses and users building a transparent and trustworthy marketplace.
          </motion.p>
        </div>
      </div>
    </div>
  );
}
