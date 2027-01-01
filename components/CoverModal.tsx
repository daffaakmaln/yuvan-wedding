"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { MailOpen } from "lucide-react";

interface CoverModalProps {
  isOpen: boolean;
  onOpen: () => void;
  guestName: string;
}

const slowEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CoverModal({
  isOpen,
  onOpen,
  guestName,
}: CoverModalProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 2.2, ease: slowEase }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A1A19]"
        >
          {/* Preload bumper video while guest is on cover */}
          <video
            src="/fix.mp4"
            preload="auto"
            muted
            playsInline
            aria-hidden="true"
            className="hidden"
          />
          <div className="relative w-full max-w-[480px] h-full overflow-hidden bg-[#562826] border-x border-[#E9C763]/25 grid grid-cols-[24%_76%]">
            {/* Left vertical sidebar: SAVE THE DATE + vertical line */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: slowEase }}
              className="relative z-10 h-full bg-[#562826] border-r border-[#E9C763]/25 flex flex-col items-center justify-between pt-10 pb-8 px-2 gap-6"
            >
              <div className="flex items-start justify-center">
                <span
                  className="font-cotoris font-light text-3xl sm:text-4xl tracking-[0.12em] text-[#FFFDEE] whitespace-nowrap uppercase"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  Save The Date
                </span>
              </div>

              <div className="w-px flex-1 bg-[#E9C763]/60" />
            </motion.div>

            {/* Right main photo & lower typography */}
            <div className="relative h-full w-full overflow-hidden flex flex-col justify-end">
              {/* Background photo */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/covernew2.png"
                  alt="Yuvan dan Safira"
                  fill
                  priority
                  sizes="(max-width: 480px) 76vw, 365px"
                  className="object-cover object-[99%_center]"
                />
                {/* Soft bottom gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A1A19]/90 via-[#3A1A19]/35 to-transparent" />
              </div>

              {/* Lower-half centered content */}
              <div className="relative z-10 px-5 pb-10 pt-8 text-center flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.3, delay: 0.35, ease: slowEase }}
                  className="mb-7"
                >
                  <h1 className="font-blosta text-5xl text-[#FFFDEE] font-normal leading-none drop-shadow-sm">
                    <b>Yuvan</b>
                  </h1>
                  <span className="font-cotoris text-sm text-[#E9C763] block my-1">
                    &amp;
                  </span>
                  <span className="font-blosta text-5xl text-[#FFFDEE] font-normal leading-none block drop-shadow-sm">
                    <b>Safira</b>
                  </span>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.3, delay: 0.55, ease: slowEase }}
                  className="font-cotoris text-xs text-[#FFFDEE]/90 max-w-[200px] leading-relaxed mb-4"
                >
                  We invite you to join our wedding
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.3, delay: 0.7, ease: slowEase }}
                  className="font-cotoris text-base text-[#FFFDEE] tracking-[0.22em] tabular-nums mb-6"
                >
                  31 &nbsp;|&nbsp; 01 &nbsp;|&nbsp; 27
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.3, delay: 0.85, ease: slowEase }}
                  className="w-full max-w-[230px] space-y-2.5"
                >
                  <div>
                    <p className="font-cotoris text-[11px] text-[#FFFDEE]/75">
                      Kepada Yth.
                    </p>
                    <p className="font-cotoris text-sm text-[#E9C763] capitalize leading-snug">
                      {guestName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpen}
                    className="w-full inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#E9C763] hover:bg-[#DFBC54] active:scale-[0.98] text-[#562826] rounded-full font-cotoris font-medium text-sm tracking-wide transition-[background-color,transform] duration-150 cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
                  >
                    <MailOpen className="w-4 h-4" strokeWidth={1.5} />
                    <span>Buka Undangan</span>
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
