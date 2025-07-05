'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email:', email);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center max-w-xl"
      >
        <h1 className="text-6xl font-light tracking-tight mb-4" style={{ fontFamily: 'serif' }}>
          Lullovi
        </h1>
        <p className="text-lg text-stone-500 mb-10">
          Something beautiful is coming. Stay tuned.
        </p>

        {submitted ? (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-600 font-medium">
            Thanks! We'll keep you posted.
          </motion.p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg border border-stone-300 bg-white text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
            <button type="submit" className="px-6 py-3 rounded-lg bg-stone-900 text-white font-medium hover:bg-stone-800 transition">
              Notify Me
            </button>
          </form>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-sm text-stone-400"
      >
        &copy; 2025 Lullovi
      </motion.div>
    </div>
  );
}

