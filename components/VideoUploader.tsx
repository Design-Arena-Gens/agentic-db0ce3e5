'use client';

import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SUPPORTED_FORMATS, MAX_FILE_SIZE } from '@/lib/constants';

interface VideoUploaderProps {
  onVideoSelect: (file: File) => void;
  onUrlSubmit: (url: string) => void;
}

export default function VideoUploader({ onVideoSelect, onUrlSubmit }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateFile = (file: File): string | null => {
    if (!SUPPORTED_FORMATS.includes(file.type)) {
      return 'Unsupported file format. Please use MP4, WebM, or MOV.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File too large. Maximum size is 500MB.';
    }
    return null;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError('');

    const file = e.dataTransfer.files[0];
    if (file) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      onVideoSelect(file);
    }
  }, [onVideoSelect]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (file) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      onVideoSelect(file);
    }
  }, [onVideoSelect]);

  const handleUrlSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a video URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    onUrlSubmit(url.trim());
  }, [url, onUrlSubmit]);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="glass rounded-xl p-1 inline-flex">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'upload'
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📁 Upload File
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'url'
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🔗 Paste URL
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className={`drop-zone cursor-pointer ${isDragging ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <input
                id="file-input"
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <div className="text-center">
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ scale: isDragging ? 1.1 : 1 }}
                >
                  {isDragging ? '📥' : '🎬'}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">
                  {isDragging ? 'Drop your video here!' : 'Drag & drop your video'}
                </h3>
                <p className="text-gray-400 mb-4">
                  or click to browse your files
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
                  <span className="px-2 py-1 rounded bg-white/5">MP4</span>
                  <span className="px-2 py-1 rounded bg-white/5">WebM</span>
                  <span className="px-2 py-1 rounded bg-white/5">MOV</span>
                  <span className="px-2 py-1 rounded bg-white/5">Max 500MB</span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="url"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <form onSubmit={handleUrlSubmit} className="glass rounded-2xl p-8">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">🔗</div>
                <h3 className="text-xl font-semibold mb-2">Paste a video URL</h3>
                <p className="text-gray-400 text-sm">
                  Works with direct video links (MP4, WebM)
                </p>
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/video.mp4"
                  className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none transition-colors text-white placeholder-gray-500"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2 px-4"
                >
                  Load Video
                </button>
              </div>

              <div className="mt-4 text-center text-sm text-gray-500">
                <p>Supported: Direct video links</p>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Supported platforms */}
      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm mb-4">Works with videos from:</p>
        <div className="flex flex-wrap justify-center gap-4 text-2xl">
          <span title="YouTube">▶️</span>
          <span title="TikTok">📱</span>
          <span title="Instagram">📸</span>
          <span title="Twitch">🎮</span>
          <span title="Facebook">👍</span>
          <span title="Vimeo">🎬</span>
        </div>
      </div>
    </div>
  );
}
