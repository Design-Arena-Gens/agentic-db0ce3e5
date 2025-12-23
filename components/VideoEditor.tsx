'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VideoClip, TranscriptSegment, CaptionStyle, AspectRatio, ProcessingState } from '@/lib/types';
import { ASPECT_RATIOS, DEFAULT_CAPTION_STYLE, CAPTION_FONTS, CAPTION_COLORS, CAPTION_BACKGROUNDS, CAPTION_ANIMATIONS } from '@/lib/constants';
import { formatTime } from '@/lib/transcription';
import { createClipsFromTranscript, simulateAIAnalysis, generateHashtags, generateTitle } from '@/lib/ai-analyzer';
import { generateSimulatedTranscript } from '@/lib/transcription';
import ClipCard from './ClipCard';
import Timeline from './Timeline';

interface VideoEditorProps {
  videoFile: File | null;
  videoUrl: string | null;
  onBack: () => void;
}

export default function VideoEditor({ videoFile, videoUrl, onBack }: VideoEditorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [videoSrc, setVideoSrc] = useState<string>('');
  const [videoDuration, setVideoDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [clips, setClips] = useState<VideoClip[]>([]);
  const [selectedClip, setSelectedClip] = useState<VideoClip | null>(null);
  const [transcript, setTranscript] = useState<TranscriptSegment[]>([]);
  
  const [processingState, setProcessingState] = useState<ProcessingState>({
    stage: 'loading',
    progress: 0,
    message: 'Loading video...'
  });
  
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>(DEFAULT_CAPTION_STYLE);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(ASPECT_RATIOS[0]);
  const [showCaptions, setShowCaptions] = useState(true);
  
  const [activeTab, setActiveTab] = useState<'clips' | 'edit' | 'captions' | 'export'>('clips');

  // Load video
  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile);
      setVideoSrc(url);
      return () => URL.revokeObjectURL(url);
    } else if (videoUrl) {
      setVideoSrc(videoUrl);
    }
  }, [videoFile, videoUrl]);

  // Handle video metadata loaded
  const handleVideoLoaded = useCallback(() => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      setVideoDuration(duration);
      
      // Start AI processing
      processVideo(duration);
    }
  }, []);

  // AI video processing simulation
  const processVideo = async (duration: number) => {
    setProcessingState({ stage: 'transcribing', progress: 0, message: 'Transcribing audio...' });
    
    // Simulate transcription progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(r => setTimeout(r, 200));
      setProcessingState(prev => ({ ...prev, progress: i }));
    }
    
    // Generate simulated transcript
    const simulatedTranscript = generateSimulatedTranscript(duration);
    setTranscript(simulatedTranscript);
    
    setProcessingState({ stage: 'analyzing', progress: 0, message: 'Analyzing for viral moments...' });
    
    // Simulate AI analysis progress
    for (let i = 0; i <= 100; i += 15) {
      await new Promise(r => setTimeout(r, 150));
      setProcessingState(prev => ({ ...prev, progress: i }));
    }
    
    setProcessingState({ stage: 'generating', progress: 0, message: 'Generating clips...' });
    
    // Generate clips from transcript
    const generatedClips = createClipsFromTranscript(simulatedTranscript, duration);
    
    // If no clips found, use simulation
    const finalClips = generatedClips.length > 0 ? generatedClips : simulateAIAnalysis(duration, 5);
    
    // Generate thumbnails (simulated)
    for (let i = 0; i < finalClips.length; i++) {
      await new Promise(r => setTimeout(r, 100));
      setProcessingState(prev => ({ ...prev, progress: (i / finalClips.length) * 100 }));
    }
    
    setClips(finalClips);
    setProcessingState({ stage: 'complete', progress: 100, message: 'Processing complete!' });
  };

  // Video time update
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  // Play/pause toggle
  const togglePlayPause = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  }, [isPlaying]);

  // Seek to time
  const seekTo = useCallback((time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  }, []);

  // Play clip
  const playClip = useCallback((clip: VideoClip) => {
    setSelectedClip(clip);
    if (videoRef.current) {
      videoRef.current.currentTime = clip.startTime;
      videoRef.current.play();
    }
  }, []);

  // Get current caption
  const getCurrentCaption = useCallback(() => {
    if (!showCaptions || transcript.length === 0) return '';
    
    const segment = transcript.find(
      s => currentTime >= s.start && currentTime <= s.end
    );
    
    return segment?.text || '';
  }, [currentTime, transcript, showCaptions]);

  // Download clip (creates a trimmed version)
  const downloadClip = useCallback(async (clip: VideoClip) => {
    // Since we can't use FFmpeg in browser easily for this demo,
    // we'll create a simple download that opens video at timestamp
    const video = videoRef.current;
    if (!video) return;
    
    // Create a notification about the limitation
    alert(`Download starting...\n\nNote: In a production environment with server-side processing, this would export a properly trimmed clip from ${formatTime(clip.startTime)} to ${formatTime(clip.endTime)}.\n\nFor this demo, the full video will be downloaded.`);
    
    // Download the original video
    const link = document.createElement('a');
    link.href = videoSrc;
    link.download = `${clip.title.replace(/[^a-z0-9]/gi, '_')}.mp4`;
    link.click();
  }, [videoSrc]);

  // Export all clips
  const exportAllClips = useCallback(() => {
    alert(`Export all ${clips.length} clips!\n\nIn a production environment, this would batch process and download all detected clips as a ZIP file.`);
  }, [clips.length]);

  return (
    <div className="min-h-screen pb-8">
      {/* Top bar */}
      <div className="glass sticky top-0 z-40 px-4 py-3 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <span className="mr-2">←</span>
          Back
        </button>
        
        <div className="flex items-center space-x-4">
          {processingState.stage === 'complete' && (
            <>
              <span className="text-sm text-gray-400">
                {clips.length} clips detected
              </span>
              <button onClick={exportAllClips} className="btn-primary text-sm py-2">
                📥 Export All
              </button>
            </>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main video preview */}
          <div className="lg:col-span-2 space-y-4">
            {/* Video container */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className={`relative bg-black ${
                aspectRatio.value === '9:16' ? 'aspect-9-16 max-w-xs mx-auto' :
                aspectRatio.value === '1:1' ? 'aspect-1-1 max-w-md mx-auto' :
                'aspect-16-9'
              }`}>
                <video
                  ref={videoRef}
                  src={videoSrc}
                  className="absolute inset-0 w-full h-full object-contain"
                  onLoadedMetadata={handleVideoLoaded}
                  playsInline
                />
                
                {/* Caption overlay */}
                <AnimatePresence>
                  {showCaptions && getCurrentCaption() && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`absolute left-4 right-4 text-center ${
                        captionStyle.position === 'top' ? 'top-4' :
                        captionStyle.position === 'middle' ? 'top-1/2 -translate-y-1/2' :
                        'bottom-16'
                      }`}
                    >
                      <span
                        className="px-4 py-2 rounded-lg inline-block caption-text"
                        style={{
                          fontFamily: captionStyle.fontFamily,
                          fontSize: `${captionStyle.fontSize}px`,
                          fontWeight: captionStyle.fontWeight,
                          color: captionStyle.color,
                          backgroundColor: captionStyle.backgroundColor,
                        }}
                      >
                        {getCurrentCaption()}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Processing overlay */}
                <AnimatePresence>
                  {processingState.stage !== 'complete' && processingState.stage !== 'idle' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/80 flex items-center justify-center"
                    >
                      <div className="text-center">
                        <div className="spinner mx-auto mb-4" />
                        <p className="text-white font-medium mb-2">{processingState.message}</p>
                        <div className="w-48 mx-auto progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${processingState.progress}%` }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Video controls */}
              <div className="p-4 space-y-3">
                {/* Progress bar */}
                <div 
                  className="h-2 bg-white/10 rounded-full cursor-pointer relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seekTo(percent * videoDuration);
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                    style={{ width: `${(currentTime / videoDuration) * 100}%` }}
                  />
                  {/* Clip markers */}
                  {clips.map(clip => (
                    <div
                      key={clip.id}
                      className="absolute top-0 bottom-0 bg-green-500/30 rounded"
                      style={{
                        left: `${(clip.startTime / videoDuration) * 100}%`,
                        width: `${((clip.endTime - clip.startTime) / videoDuration) * 100}%`,
                      }}
                    />
                  ))}
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={togglePlayPause}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    >
                      {isPlaying ? '⏸️' : '▶️'}
                    </button>
                    <span className="text-sm text-gray-400">
                      {formatTime(currentTime)} / {formatTime(videoDuration)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowCaptions(!showCaptions)}
                      className={`px-3 py-1 rounded text-sm ${
                        showCaptions ? 'bg-primary-500/30 text-primary-400' : 'bg-white/10 text-gray-400'
                      }`}
                    >
                      CC
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline component */}
            <Timeline
              duration={videoDuration}
              currentTime={currentTime}
              clips={clips}
              selectedClip={selectedClip}
              onSeek={seekTo}
              onClipSelect={playClip}
            />
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Tabs */}
            <div className="glass rounded-xl p-1 flex">
              {(['clips', 'edit', 'captions', 'export'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-primary-500/30 to-accent-500/30 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="glass rounded-xl p-4 max-h-[600px] overflow-y-auto">
              <AnimatePresence mode="wait">
                {activeTab === 'clips' && (
                  <motion.div
                    key="clips"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="font-semibold">AI-Detected Clips</h3>
                    {clips.length === 0 ? (
                      <p className="text-gray-400 text-sm">Processing video...</p>
                    ) : (
                      clips.map((clip, index) => (
                        <ClipCard
                          key={clip.id}
                          clip={clip}
                          index={index}
                          isSelected={selectedClip?.id === clip.id}
                          onPlay={() => playClip(clip)}
                          onDownload={() => downloadClip(clip)}
                        />
                      ))
                    )}
                  </motion.div>
                )}

                {activeTab === 'edit' && (
                  <motion.div
                    key="edit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="font-semibold">Aspect Ratio</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {ASPECT_RATIOS.map(ratio => (
                        <button
                          key={ratio.name}
                          onClick={() => setAspectRatio(ratio)}
                          className={`p-3 rounded-lg text-sm ${
                            aspectRatio.name === ratio.name
                              ? 'bg-primary-500/30 border border-primary-500'
                              : 'bg-white/5 border border-transparent hover:border-white/20'
                          }`}
                        >
                          <span className="text-lg mr-2">{ratio.icon}</span>
                          {ratio.name}
                        </button>
                      ))}
                    </div>

                    {selectedClip && (
                      <>
                        <h3 className="font-semibold mt-6">Clip Details</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Start</span>
                            <span>{formatTime(selectedClip.startTime)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">End</span>
                            <span>{formatTime(selectedClip.endTime)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Duration</span>
                            <span>{formatTime(selectedClip.duration)}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {activeTab === 'captions' && (
                  <motion.div
                    key="captions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Captions</h3>
                      <button
                        onClick={() => setShowCaptions(!showCaptions)}
                        className={`px-3 py-1 rounded text-sm ${
                          showCaptions ? 'bg-green-500/30 text-green-400' : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {showCaptions ? 'On' : 'Off'}
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-400 mb-1 block">Font</label>
                        <select
                          value={captionStyle.fontFamily}
                          onChange={(e) => setCaptionStyle(prev => ({ ...prev, fontFamily: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm"
                        >
                          {CAPTION_FONTS.map(font => (
                            <option key={font.value} value={font.value}>{font.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-sm text-gray-400 mb-1 block">Size: {captionStyle.fontSize}px</label>
                        <input
                          type="range"
                          min="16"
                          max="48"
                          value={captionStyle.fontSize}
                          onChange={(e) => setCaptionStyle(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-gray-400 mb-1 block">Color</label>
                        <div className="flex gap-2">
                          {CAPTION_COLORS.map(color => (
                            <button
                              key={color.value}
                              onClick={() => setCaptionStyle(prev => ({ ...prev, color: color.value }))}
                              className={`w-8 h-8 rounded-full border-2 ${
                                captionStyle.color === color.value ? 'border-primary-500' : 'border-transparent'
                              }`}
                              style={{ backgroundColor: color.value }}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-400 mb-1 block">Background</label>
                        <select
                          value={captionStyle.backgroundColor}
                          onChange={(e) => setCaptionStyle(prev => ({ ...prev, backgroundColor: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm"
                        >
                          {CAPTION_BACKGROUNDS.map(bg => (
                            <option key={bg.value} value={bg.value}>{bg.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-sm text-gray-400 mb-1 block">Position</label>
                        <div className="flex gap-2">
                          {(['top', 'middle', 'bottom'] as const).map(pos => (
                            <button
                              key={pos}
                              onClick={() => setCaptionStyle(prev => ({ ...prev, position: pos }))}
                              className={`flex-1 py-2 rounded capitalize ${
                                captionStyle.position === pos
                                  ? 'bg-primary-500/30 text-primary-400'
                                  : 'bg-white/5 text-gray-400'
                              }`}
                            >
                              {pos}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'export' && (
                  <motion.div
                    key="export"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="font-semibold">Export Options</h3>
                    
                    <div className="space-y-3">
                      <button
                        onClick={exportAllClips}
                        className="w-full btn-primary py-3"
                        disabled={clips.length === 0}
                      >
                        📥 Export All Clips ({clips.length})
                      </button>
                      
                      {selectedClip && (
                        <button
                          onClick={() => downloadClip(selectedClip)}
                          className="w-full btn-secondary py-3"
                        >
                          📥 Export Selected Clip
                        </button>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>Format</span>
                        <span>MP4</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Quality</span>
                        <span>HD (1080p)</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Aspect Ratio</span>
                        <span>{aspectRatio.name}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Captions</span>
                        <span>{showCaptions ? 'Included' : 'None'}</span>
                      </div>
                    </div>

                    <div className="pt-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                      <p className="text-green-400 text-sm">
                        ✨ Free export • No watermarks • Unlimited downloads
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
