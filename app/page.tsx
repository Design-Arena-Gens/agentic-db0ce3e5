'use client';

import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';
import VideoUploader from '@/components/VideoUploader';
import VideoEditor from '@/components/VideoEditor';

type AppView = 'landing' | 'upload' | 'editor';

export default function Home() {
  const [view, setView] = useState<AppView>('landing');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const uploadSectionRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = useCallback(() => {
    setView('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleVideoSelect = useCallback((file: File) => {
    setVideoFile(file);
    setVideoUrl(null);
    setView('editor');
  }, []);

  const handleUrlSubmit = useCallback((url: string) => {
    setVideoUrl(url);
    setVideoFile(null);
    setView('editor');
  }, []);

  const handleBackToUpload = useCallback(() => {
    setVideoFile(null);
    setVideoUrl(null);
    setView('upload');
  }, []);

  const handleBackToLanding = useCallback(() => {
    setVideoFile(null);
    setVideoUrl(null);
    setView('landing');
  }, []);

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Header onGetStarted={handleGetStarted} />
            <Hero onGetStarted={handleGetStarted} />
            <Features />
            <HowItWorks />
            <Testimonials />
            <Pricing onGetStarted={handleGetStarted} />
            <Footer />
          </motion.div>
        )}

        {view === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen"
          >
            {/* Header */}
            <header className="glass sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                  <button
                    onClick={handleBackToLanding}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <span className="text-2xl">✂️</span>
                    </div>
                    <span className="text-xl font-bold gradient-text">ClipGenius AI</span>
                  </button>
                  
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                    100% Free
                  </span>
                </div>
              </div>
            </header>

            {/* Upload section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" ref={uploadSectionRef}>
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">
                  Upload Your <span className="gradient-text">Video</span>
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Drop your long-form video and let our AI transform it into viral short clips.
                </p>
              </div>

              <VideoUploader
                onVideoSelect={handleVideoSelect}
                onUrlSubmit={handleUrlSubmit}
              />

              {/* Tips section */}
              <div className="mt-16 max-w-3xl mx-auto">
                <h2 className="text-xl font-semibold mb-6 text-center">Tips for Best Results</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">🎙️</div>
                    <h3 className="font-medium mb-1">Clear Audio</h3>
                    <p className="text-sm text-gray-400">Better audio quality = better transcription</p>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">⏱️</div>
                    <h3 className="font-medium mb-1">5-60 Minutes</h3>
                    <p className="text-sm text-gray-400">Ideal video length for clip detection</p>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">💬</div>
                    <h3 className="font-medium mb-1">Talking Content</h3>
                    <p className="text-sm text-gray-400">Works best with speech-based videos</p>
                  </div>
                </div>
              </div>
            </div>

            <Footer />
          </motion.div>
        )}

        {view === 'editor' && (
          <motion.div
            key="editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <VideoEditor
              videoFile={videoFile}
              videoUrl={videoUrl}
              onBack={handleBackToUpload}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
