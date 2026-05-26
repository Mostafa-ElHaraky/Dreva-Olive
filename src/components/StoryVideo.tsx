'use client';

import { useState, useEffect, useRef } from 'react';
import { Volume2, X, Play } from 'lucide-react';

export function StoryVideo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  // IntersectionObserver — play when visible, pause when out of view
  useEffect(() => {
    const video = inlineVideoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Inline silent video — portrait card */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[320px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group bg-black"
        onClick={() => setIsModalOpen(true)}
        role="button"
        tabIndex={0}
        aria-label="Watch our story with sound"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsModalOpen(true); }}
      >
        {/* Silent autoplay video */}
        <video
          ref={inlineVideoRef}
          src="/IMG_2639.MP4"
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Gradient overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Sound icon — top right */}
        <div className="absolute top-4 right-4 w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 group-hover:bg-black/60 transition-all">
          <Volume2 className="w-4 h-4 text-white" />
        </div>

        {/* Tap to play with sound — bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
            <Play className="w-4 h-4 text-white fill-white ml-0.5" />
          </div>
          <p className="text-white text-sm font-medium drop-shadow">Tap to watch with sound</p>
        </div>
      </div>

      {/* Modal — full video with sound */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full transition-all duration-300 hover:rotate-90 hover:scale-110 cursor-pointer"
            onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
            aria-label="Close video"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Video container — portrait */}
          <div
            className="relative w-[90vw] max-w-[420px] aspect-[9/16] max-h-[85vh] bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              className="w-full h-full object-contain"
              src="/IMG_2639.MP4"
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}