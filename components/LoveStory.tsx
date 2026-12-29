"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

interface StoryItem {
  id: number;
  title: string;
  date: string;
  content: string;
}

const stories: StoryItem[] = [
  {
    id: 1,
    title: "Awal Bertemu",
    date: "18 Maret 2023",
    content:
      "Segalanya bermula dari perkenalan sederhana yang perlahan tumbuh menjadi rasa saling percaya. Dari percakapan ringan hingga doa yang sama, kami belajar mengenal satu sama lain dengan tenang.",
  },
  {
    id: 2,
    title: "Lamaran",
    date: "31 Oktober 2026",
    content:
      "Pada 31 Oktober 2026, dengan niat yang tulus dan restu kedua keluarga, Yuvan melamar Safira. Hari yang penuh syukur ini mengukuhkan langkah kami menuju ikatan pernikahan.",
  },
  {
    id: 3,
    title: "Menikah",
    date: "31 Januari 2027",
    content:
      "Pada 31 Januari 2027, dengan izin dan rahmat Allah SWT, kami melangkah bersama membangun rumah tangga sebagai suami dan istri, menyatukan cinta dan doa dalam ikatan suci pernikahan.",
  },
];

export default function LoveStory() {
  const [activeId, setActiveId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]">
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/love.png"
          alt=""
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10">
        <RevealOnScroll delay={0}>
          <div className="flex justify-center mb-3">
            <Image
              src="/1CHIBI2.svg"
              alt="Chibi Yuvan dan Safira"
              width={160}
              height={160}
              className="w-28 h-auto object-contain"
            />
          </div>
          <p className="font-body text-xs text-[#7A4B49] mb-1">
            Perjalanan Kami
          </p>
          <h2 className="font-elegant text-3xl font-medium text-[#562826] mb-2">
            Kisah Cinta
          </h2>
          <p className="font-body text-xs text-[#7A4B49] max-w-[300px] mx-auto mb-8 leading-relaxed">
            Datangnya cinta adalah takdir, hadir perlahan di waktu yang paling
            tepat.
          </p>
        </RevealOnScroll>

        {/* Accordion list */}
        <div className="max-w-[360px] mx-auto space-y-3 text-left">
          {stories.map((story, idx) => {
            const isOpen = activeId === story.id;
            return (
              <RevealOnScroll key={story.id} delay={idx * 0.05}>
                <div className="bg-[#F7F3DD] rounded-2xl border border-[#562826]/12 overflow-hidden">
                  <button
                    onClick={() => toggle(story.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-[#EFE9CE]/60 transition-colors duration-150"
                  >
                    <div className="flex items-center gap-3">
                      <Heart
                        className={`w-4 h-4 shrink-0 transition-colors duration-150 ${
                          isOpen
                            ? "text-[#562826] fill-[#E9C763]"
                            : "text-[#7A4B49]"
                        }`}
                        strokeWidth={1.5}
                      />
                      <div>
                        <h3 className="font-elegant text-lg font-medium text-[#562826] leading-snug">
                          {story.title}
                        </h3>
                        <span className="font-body text-xs text-[#7A4B49] block">
                          {story.date}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A4B49] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#562826]" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.25, ease: "easeOut" },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3 font-body text-sm text-[#562826]/90 leading-relaxed border-t border-[#562826]/10 bg-[#FFFDEE]/60">
                          {story.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
