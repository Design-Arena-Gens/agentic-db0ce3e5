'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { VideoClip } from '@/lib/types';
import { formatTime } from '@/lib/transcription';

interface ClipCardProps {
  clip: VideoClip;
  index: number;
  isSelected: boolean;
  onPlay: () => void;
  onDownload: () => void;
}

export default function ClipCard({ clip, index, isSelected, onPlay, onDownload }: ClipCardProps) {
  const scoreColor = clip.score >= 80 ? 'text-green-400' : clip.score >= 60 ? 'text-yellow-400' : 'text-gray-400';
  const scoreBg = clip.score >= 80 ? 'bg-green-500/20' : clip.score >= 60 ? 'bg-yellow-500/20' : 'bg-gray-500/20';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`clip-card p-3 ${isSelected ? 'border-primary-500 glow-blue' : ''}`}
    >
      <div className="flex items-start gap-3">
        {/* Thumbnail placeholder */}
        <div className="w-20 h-28 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">🎬</span>
        </div>

        <div className="flex-1 min-w-0">
          {/* Title and score */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-medium text-sm truncate" title={clip.title}>
              Clip {index + 1}
            </h4>
            <span className={`text-xs px-2 py-0.5 rounded ${scoreBg} ${scoreColor} flex-shrink-0`}>
              {clip.score}%
            </span>
          </div>

          {/* Duration */}
          <p className="text-xs text-gray-400 mb-2">
            {formatTime(clip.startTime)} - {formatTime(clip.endTime)} • {formatTime(clip.duration)}
          </p>

          {/* Preview text */}
          <p className="text-xs text-gray-500 line-clamp-2 mb-2">
            {clip.transcript.slice(0, 80)}...
          </p>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-1 mb-2">
            {clip.hashtags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-primary-400">
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={onPlay}
              className="flex-1 text-xs py-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
            >
              ▶️ Preview
            </button>
            <button
              onClick={onDownload}
              className="flex-1 text-xs py-1.5 rounded bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 transition-colors"
            >
              📥 Export
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
