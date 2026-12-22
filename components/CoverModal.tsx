"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { MailOpen } from "lucide-react";
import { GununganMark } from "./WayangOrnaments";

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
          <div className="relative w-full max-w-[480px] h-full flex flex-col justify-between overflow-hidden bg-[#562826] border-x border-[#E9C763]/25">
            {/* Couple photo with maroon veil */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/new_photos/1.jpg"
                alt="Yuvan dan Safira"
                fill
                priority
                sizes="(max-width: 480px) 100vw, 480px"
                className="object-cover object-center opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#562826]/75 via-[#562826]/70 to-[#3A1A19]/95" />
            </div>

            {/* Inner gold hairline frame */}
            <div className="pointer-events-none absolute inset-4 z-10 border border-[#E9C763]/25 rounded-2xl" />

            {/* Top ornament */}
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.15, ease: slowEase }}
              className="relative z-10 w-full pt-8 flex flex-col items-center"
            >
              <Image
                src="/2025/06/Lampu-a-768x660.png"
                alt="Ornamen Lampu"
                width={160}
                height={138}
                priority
                className="w-28 opacity-90"
              />
            </motion.div>

            {/* Center: Gunungan + Couple Names in Julietta Messie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.45, ease: slowEase }}
              className="relative z-10 px-8 text-center"
            >
              <div className="flex justify-center mb-4">
                <GununganMark className="w-11 h-16 text-[#E9C763]" />
              </div>

              <p className="font-elegant text-base text-[#E9C763] tracking-normal mb-2">
                The Wedding of
              </p>

              <h1 className="font-script text-6xl text-[#FFFDEE] leading-tight font-normal">
                Yuvan &amp; Safira
              </h1>

              <p className="font-body text-sm text-[#E9C763]/90 mt-3 font-normal">
                Minggu, 31 Januari 2027
              </p>
            </motion.div>

            {/* Bottom Guest Card & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.8, ease: slowEase }}
              className="relative z-10 px-8 pb-12 text-center"
            >
              <div className="bg-[#FFFDEE] rounded-2xl p-5 border border-[#E9C763]/40 mb-5">
                <p className="font-body text-xs text-[#7A4B49] mb-1">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <h2 className="font-elegant text-2xl font-medium text-[#562826] my-1 capitalize">
                  {guestName}
                </h2>
                <p className="font-body text-xs text-[#7A4B49]/85 mt-1">
                  Mohon maaf apabila ada kesalahan penulisan nama atau gelar
                </p>
              </div>

              <button
                onClick={onOpen}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E9C763] hover:bg-[#DFBC54] active:scale-[0.98] text-[#562826] rounded-lg font-body font-medium text-sm transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C763]"
              >
                <MailOpen className="w-4 h-4" strokeWidth={1.5} />
                <span>Buka Undangan</span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
