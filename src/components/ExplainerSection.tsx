'use client';

import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function ExplainerSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Single swappable env var or constant for YouTube / Vimeo / self-hosted video ID
  const explainerVideoId = process.env.NEXT_PUBLIC_EXPLAINER_VIDEO_ID || '';
  const explainerVideoPath = process.env.NEXT_PUBLIC_EXPLAINER_VIDEO_PATH || '/media/video/edunova-explainer.mp4';

  const togglePlay = () => {
    const video = document.getElementById('explainerVideo') as HTMLVideoElement;
    if (video) {
      if (isPlaying) {
        video.pause();
        setIsPlaying(false);
      } else {
        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    const video = document.getElementById('explainerVideo') as HTMLVideoElement;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    } else {
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="explainer-video" className="relative py-24 px-6 md:px-12 bg-[#08080B] border-t border-white/05">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Chapter Eyebrow */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="eyebrow text-[#2DD4BF]">CHAPTER 02 — THE FILM</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-white mt-2">
              See EduNova in <span className="italic text-[#2DD4BF]">Motion</span>
            </h2>
          </div>
          <p className="font-body text-sm text-[#9E9EA9] max-w-sm">
            Experience how story, adaptive AI, and micro-interactivity transform complex concepts into pure wonder.
          </p>
        </div>

        {/* Cinematic Video Player Container */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden glass-card border border-white/10 group shadow-2xl shadow-black bg-[#0D0D12]">
          {/* Lite-Embed iframe if external ID is set, or native video with hero poster */}
          {explainerVideoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${explainerVideoId}?autoplay=1&muted=1`}
              title="EduNova Platform Explainer"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <video
                id="explainerVideo"
                poster="/media/image/hero-poster.jpg"
                src={explainerVideoPath}
                className="w-full h-full object-cover"
                playsInline
                muted={isMuted}
                onEnded={() => setIsPlaying(false)}
              />

              {/* Cinematic Overlay & Custom Minimal Play Controls */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 flex flex-col items-center justify-center gap-4 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-radial from-[#2DD4BF]/15 via-[#8B5CF6]/05 to-transparent blur-2xl pointer-events-none" />

                  <button
                    onClick={togglePlay}
                    className="relative z-10 w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-2xl cursor-pointer"
                    aria-label="Play explainer video"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#2DD4BF] flex items-center justify-center text-black">
                      <Play className="w-6 h-6 fill-black ml-1" />
                    </div>
                  </button>

                  <div className="relative z-10 text-center space-y-1">
                    <p className="font-display text-lg text-white font-medium">EduNova Platform Explainer</p>
                    <p className="font-mono text-xs text-[#9E9EA9]">3 MIN 20 SEC • CINEMATIC FILM OVERVIEW</p>
                  </div>
                </div>
              )}

              {/* Custom Minimal Controls Chrome */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between transition-opacity duration-300 ${
                  isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>
                  <span className="font-mono text-xs text-[#9E9EA9]">00:00 / 03:20</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <div className="px-3 py-1 rounded-full bg-white/05 border border-white/10 text-[11px] font-mono text-[#2DD4BF] flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>AI Narration Ready</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
