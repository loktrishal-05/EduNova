'use client';

import React, { useRef, useState, useEffect } from 'react';

interface ChapterBackgroundVideoProps {
  mp4Src: string;
  webmSrc?: string;
  posterSrc: string;
  accentColor: string;
  overlayOpacity?: string;
}

export default function ChapterBackgroundVideo({
  mp4Src,
  webmSrc,
  posterSrc,
  accentColor,
  overlayOpacity = 'bg-[#08080B]/80',
}: ChapterBackgroundVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      setIsReducedMotion(true);
      return;
    }

    // Attach IntersectionObserver to lazy load video when near viewport (~1.5 viewports away)
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (isReducedMotion) {
    return (
      <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-40 scale-105 filter blur-xs"
          style={{ backgroundImage: `url(${posterSrc})` }}
        />
        <div className={`absolute inset-0 ${overlayOpacity}`} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {shouldLoadVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          className="w-full h-full object-cover opacity-45 scale-105 transition-opacity duration-1000"
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={mp4Src} type="video/mp4" />
        </video>
      ) : (
        <div
          className="w-full h-full bg-cover bg-center opacity-30 filter blur-xs"
          style={{ backgroundImage: `url(${posterSrc})` }}
        />
      )}

      {/* Dark Scrim / WCAG AA Overlay */}
      <div className={`absolute inset-0 ${overlayOpacity}`} />

      {/* Subtle Per-World Radial Accent Glow */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accentColor}40, transparent 70%)`,
        }}
      />
    </div>
  );
}
