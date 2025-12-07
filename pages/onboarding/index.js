```
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Lock, Users } from 'lucide-react';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-6 z-10"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto flex items-center justify-center shadow-xl shadow-primary/20">
          <Heart size={48} className="text-white" fill="currentColor" />
        </div>
        
        <h1 className="text-5xl font-bold tracking-tight text-gradient">
          SoulSync
        </h1>
        
        <p className="text-gray-500 text-lg max-w-xs mx-auto leading-relaxed">
          Where hearts connect with trusted families.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-12 space-y-8 w-full max-w-sm z-10"
      >
        <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Lock size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Privacy First</h3>
            <p className="text-sm text-gray-500">Your contact details are safe.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
            <Users size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Family Verified</h3>
            <p className="text-sm text-gray-500">Matches vouched by relatives.</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-auto pt-12 w-full max-w-sm z-10"
      >
        <Link href="/onboarding/login" className="block w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-full font-bold text-center shadow-lg shadow-primary/30 hover:opacity-90 transition-opacity">
          Get Started
        </Link>
        <p className="text-center text-xs text-gray-400 mt-4">
          By continuing, you agree to our Terms & Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
}
```
