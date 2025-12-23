'use client';

import React from 'react';

interface HeaderProps {
  onGetStarted?: () => void;
}

export default function Header({ onGetStarted }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-2xl">✂️</span>
            </div>
            <span className="text-xl font-bold gradient-text">ClipGenius AI</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
              How it Works
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">
              Pricing
            </a>
          </nav>

          {/* CTA */}
          <div className="flex items-center space-x-4">
            <span className="hidden sm:block px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-400 border border-green-500/30">
              100% Free
            </span>
            <button
              onClick={onGetStarted}
              className="btn-primary text-sm"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
