"use client";

import React, { useEffect, useRef } from "react";
import { Music, VolumeX } from "lucide-react";

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function AudioPlayer({ isPlaying, onToggle }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <>
      <audio ref={audioRef} src="/audio/background.mp3" loop preload="metadata" />
      <button
        onClick={onToggle}
        aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
        className={`fixed z-40 bottom-20 right-4 md:right-[calc(50%-224px)] w-10 h-10 rounded-full flex items-center justify-center border transition-[background-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C763] ${
          isPlaying
            ? "bg-[#562826] text-[#E9C763] border-[#E9C763]/40 shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
            : "bg-[#FFFDEE] text-[#562826] border-[#562826]/15 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
        }`}
      >
        {isPlaying ? (
          <Music className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <VolumeX className="w-4 h-4" strokeWidth={1.5} />
        )}
      </button>
    </>
  );
}
