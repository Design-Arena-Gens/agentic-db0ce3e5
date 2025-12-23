'use client';

import React, { useRef, useCallback } from 'react';
import { VideoClip } from '@/lib/types';
import { formatTime } from '@/lib/transcription';

interface TimelineProps {
  duration: number;
  currentTime: number;
  clips: VideoClip[];
  selectedClip: VideoClip | null;
  onSeek: (time: number) => void;
  onClipSelect: (clip: VideoClip) => void;
}

export default function Timeline({
  duration,
  currentTime,
  clips,
  selectedClip,
  onSeek,
  onClipSelect
}: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const handleTimelineClick = useCallback((e: React.MouseEvent) => {
    if (!timelineRef.current || duration === 0) return;
    
    const rect = timelineRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const time = percent * duration;
    onSeek(Math.max(0, Math.min(time, duration)));
  }, [duration, onSeek]);

  // Generate time markers
  const markers: number[] = [];
  const interval = duration > 300 ? 60 : duration > 60 ? 30 : 10;
  for (let t = 0; t <= duration; t += interval) {
    markers.push(t);
  }

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">Timeline</span>
        <span className="text-sm text-gray-400">
          {clips.length} clips detected
        </span>
      </div>

      {/* Timeline track */}
      <div
        ref={timelineRef}
        className="timeline-track relative cursor-pointer"
        onClick={handleTimelineClick}
      >
        {/* Waveform visualization (simplified) */}
        <div className="absolute inset-0 flex items-center px-1">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 mx-px bg-white/20 rounded-full"
              style={{
                height: `${20 + Math.random() * 60}%`,
              }}
            />
          ))}
        </div>

        {/* Clip segments */}
        {clips.map((clip, index) => (
          <div
            key={clip.id}
            className={`timeline-segment cursor-pointer hover:brightness-125 transition-all ${
              selectedClip?.id === clip.id ? 'ring-2 ring-white' : ''
            }`}
            style={{
              left: `${(clip.startTime / duration) * 100}%`,
              width: `${((clip.endTime - clip.startTime) / duration) * 100}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onClipSelect(clip);
            }}
            title={`Clip ${index + 1}: ${formatTime(clip.startTime)} - ${formatTime(clip.endTime)}`}
          >
            <span className="absolute top-1 left-1 text-xs font-medium">
              {index + 1}
            </span>
          </div>
        ))}

        {/* Playhead */}
        <div
          className="timeline-playhead"
          style={{ left: `${(currentTime / duration) * 100}%` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
        </div>
      </div>

      {/* Time markers */}
      <div className="relative mt-2 h-4">
        {markers.map(time => (
          <span
            key={time}
            className="absolute text-xs text-gray-500 -translate-x-1/2"
            style={{ left: `${(time / duration) * 100}%` }}
          >
            {formatTime(time)}
          </span>
        ))}
      </div>

      {/* Clip list (compact) */}
      {clips.length > 0 && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {clips.map((clip, index) => (
            <button
              key={clip.id}
              onClick={() => onClipSelect(clip)}
              className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm transition-all ${
                selectedClip?.id === clip.id
                  ? 'bg-primary-500/30 border border-primary-500 text-white'
                  : 'bg-white/5 border border-transparent hover:bg-white/10 text-gray-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🎬</span>
                <div className="text-left">
                  <div className="font-medium">Clip {index + 1}</div>
                  <div className="text-xs opacity-60">{formatTime(clip.duration)}</div>
                </div>
                <span className={`text-xs px-1.5 py-0.5 rounded ${
                  clip.score >= 80 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {clip.score}%
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
