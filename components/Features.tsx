'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES } from '@/lib/constants';

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Everything You Need to
            <span className="gradient-text"> Go Viral</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional-grade video editing tools powered by AI, completely free.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="feature-card hover:scale-105 transition-transform duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Comparison section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Why Choose <span className="gradient-text">ClipGenius AI</span>?
          </h3>
          
          <div className="glass rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 text-left">Feature</th>
                  <th className="px-6 py-4 text-center">ClipGenius AI</th>
                  <th className="px-6 py-4 text-center text-gray-500">Others</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Price', 'Free Forever', '$19-99/mo'],
                  ['Watermarks', 'None', 'Yes (Free tier)'],
                  ['Export Limit', 'Unlimited', 'Limited'],
                  ['AI Clip Detection', '✓', '✓'],
                  ['Auto Captions', '✓', '✓'],
                  ['Custom Branding', '✓', 'Paid only'],
                  ['API Access', '✓', 'Enterprise only'],
                ].map(([feature, us, others], i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="px-6 py-4">{feature}</td>
                    <td className="px-6 py-4 text-center text-green-400 font-medium">{us}</td>
                    <td className="px-6 py-4 text-center text-gray-500">{others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
