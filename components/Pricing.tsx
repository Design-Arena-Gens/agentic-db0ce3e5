'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface PricingProps {
  onGetStarted: () => void;
}

export default function Pricing({ onGetStarted }: PricingProps) {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg">
            One plan. Everything included. Forever free.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <div className="glass rounded-3xl overflow-hidden glow">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-500/20 to-accent-500/20 p-8 text-center">
              <div className="inline-flex items-center px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-4">
                ✨ 100% Free Forever
              </div>
              <h3 className="text-2xl font-bold mb-2">Free Plan</h3>
              <div className="flex items-end justify-center gap-1">
                <span className="text-5xl font-bold">$0</span>
                <span className="text-gray-400 mb-2">/forever</span>
              </div>
            </div>

            {/* Features */}
            <div className="p-8">
              <ul className="space-y-4 mb-8">
                {[
                  'Unlimited video uploads',
                  'AI clip detection',
                  'Auto-generated captions',
                  'All aspect ratios (9:16, 1:1, 16:9)',
                  'Custom caption styles',
                  'HD quality exports (1080p)',
                  'No watermarks',
                  'Unlimited downloads',
                  'All future features',
                  'No credit card required',
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-green-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onGetStarted}
                className="w-full btn-primary py-4 text-lg"
              >
                🚀 Get Started Free
              </button>

              <p className="text-center text-gray-500 text-sm mt-4">
                No credit card required • Instant access
              </p>
            </div>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {[
              {
                q: 'Is ClipGenius AI really free?',
                a: 'Yes! ClipGenius AI is 100% free to use with no hidden costs, no premium tiers, and no credit card required. We believe everyone should have access to professional video editing tools.',
              },
              {
                q: 'Are there any watermarks on exported videos?',
                a: 'No watermarks, ever. All your exports are clean and ready to publish directly to any platform.',
              },
              {
                q: 'What video formats are supported?',
                a: 'We support MP4, WebM, MOV, and most common video formats up to 500MB in size.',
              },
              {
                q: 'How does the AI detect viral moments?',
                a: 'Our AI analyzes your video\'s audio transcript to identify engaging hooks, emotional triggers, and content patterns that typically perform well on social media.',
              },
              {
                q: 'Can I use this for commercial purposes?',
                a: 'Absolutely! You own all the content you create with ClipGenius AI and can use it for any purpose, including commercial use.',
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="glass rounded-xl group"
              >
                <summary className="px-6 py-4 cursor-pointer flex items-center justify-between font-medium">
                  {faq.q}
                  <span className="text-primary-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="px-6 pb-4 text-gray-400">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
