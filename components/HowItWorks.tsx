'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    icon: '📤',
    title: 'Upload Your Video',
    description: 'Drop your long-form video or paste a URL. We support MP4, WebM, and more up to 500MB.',
  },
  {
    number: '02',
    icon: '🤖',
    title: 'AI Analyzes Content',
    description: 'Our AI transcribes your video and identifies the most engaging, viral-worthy moments.',
  },
  {
    number: '03',
    icon: '✨',
    title: 'Review Generated Clips',
    description: 'Browse AI-detected clips ranked by viral potential. Each clip includes suggested hashtags.',
  },
  {
    number: '04',
    icon: '🎨',
    title: 'Customize & Style',
    description: 'Add animated captions, choose aspect ratios for different platforms, and apply your branding.',
  },
  {
    number: '05',
    icon: '📥',
    title: 'Export & Share',
    description: 'Download your clips in HD quality with no watermarks. Ready for TikTok, Reels, and Shorts!',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From long video to viral clips in minutes, not hours.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-orange-500 hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`lg:flex items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                  <div className={`glass rounded-2xl p-6 inline-block ${index % 2 === 0 ? 'lg:ml-auto' : ''}`}>
                    <span className="text-sm text-primary-400 font-mono">{step.number}</span>
                    <div className="text-4xl my-3">{step.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex w-px justify-center relative">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 absolute top-1/2 -translate-y-1/2 glow" />
                </div>

                {/* Spacer */}
                <div className="lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
