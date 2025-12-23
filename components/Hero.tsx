'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-8">
            <span className="text-green-400 mr-2">✨</span>
            <span className="text-sm font-medium">100% Free • No Watermarks • Unlimited Exports</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
            Turn Long Videos into
            <br />
            <span className="gradient-text">Viral Short Clips</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            AI-powered video clipping that identifies the most engaging moments and 
            transforms them into scroll-stopping content for TikTok, Reels, and Shorts.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.button
              onClick={onGetStarted}
              className="btn-primary text-lg px-8 py-4 glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚀 Start Creating - It&apos;s Free
            </motion.button>
            <button className="btn-secondary text-lg px-8 py-4">
              ▶️ Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">10M+</div>
              <div className="text-gray-400 text-sm">Clips Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">500K+</div>
              <div className="text-gray-400 text-sm">Happy Creators</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">1B+</div>
              <div className="text-gray-400 text-sm">Views Generated</div>
            </div>
          </div>
        </motion.div>

        {/* Demo preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="glass rounded-3xl p-2 glow">
            <div className="bg-gray-900 rounded-2xl overflow-hidden">
              <div className="aspect-video relative">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎬</div>
                    <p className="text-gray-400">Drop your video here to get started</p>
                  </div>
                </div>
                
                {/* Animated elements */}
                <motion.div
                  className="absolute top-4 left-4 glass rounded-lg px-3 py-2 text-sm"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🤖 AI Analyzing...
                </motion.div>
                
                <motion.div
                  className="absolute bottom-4 right-4 glass rounded-lg px-3 py-2 text-sm"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  📊 Viral Score: 95%
                </motion.div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            className="absolute -left-8 top-1/4 glass rounded-xl p-4 hidden lg:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="text-2xl mb-2">📱</div>
            <div className="text-sm font-medium">TikTok Ready</div>
          </motion.div>

          <motion.div
            className="absolute -right-8 top-1/3 glass rounded-xl p-4 hidden lg:block"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          >
            <div className="text-2xl mb-2">✂️</div>
            <div className="text-sm font-medium">Auto Clip</div>
          </motion.div>

          <motion.div
            className="absolute -right-4 bottom-1/4 glass rounded-xl p-4 hidden lg:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            <div className="text-2xl mb-2">📝</div>
            <div className="text-sm font-medium">Captions</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
