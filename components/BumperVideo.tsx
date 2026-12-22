"use client";

import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface BumperVideoProps {
  isVisible: boolean;
  onFinish: () => void;
}

export default function BumperVideo({ isVisible, onFinish }: BumperVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isVisible && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Fallback if autoplay with sound is blocked by browser
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play().catch(() => {});
        }
      });
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#3A1A19]"
        >
          <div className="relative w-full max-w-[480px] h-full overflow-hidden bg-[#562826] border-x border-[#E9C763]/25">
            <video
              ref={videoRef}
              src="/fix.mp4"
              playsInline
              preload="auto"
              onEnded={onFinish}
              className="w-full h-full object-cover"
            />

            <button
              type="button"
              onClick={onFinish}
              className="absolute top-5 right-5 z-10 h-8 px-3.5 rounded-lg bg-[#3A1A19]/70 hover:bg-[#3A1A19]/90 text-[#FFFDEE] border border-[#E9C763]/35 font-body text-xs font-medium backdrop-blur-sm transition-colors duration-150 cursor-pointer"
            >
              Lewati
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
