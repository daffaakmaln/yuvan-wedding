"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/couple.webp"
          alt=""
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center"
        />
      </div>

      {/* Floating clouds in left/right gaps (on loop + reveal) */}
      <RevealOnScroll
        direction="left"
        delay={0.1}
        className="pointer-events-none absolute top-16 -left-10 z-[5] w-36"
      >
        <motion.div
          animate={{ x: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/cloud.webp"
            alt=""
            width={240}
            height={120}
            className="w-full h-auto opacity-85"
          />
        </motion.div>
      </RevealOnScroll>

      <RevealOnScroll
        direction="right"
        delay={0.15}
        className="pointer-events-none absolute top-[44%] -right-10 z-[5] w-40"
      >
        <motion.div
          animate={{ x: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/cloud.webp"
            alt=""
            width={240}
            height={120}
            className="w-full h-auto scale-x-[-1] opacity-85"
          />
        </motion.div>
      </RevealOnScroll>

      <RevealOnScroll
        direction="left"
        delay={0.2}
        className="pointer-events-none absolute bottom-32 -left-8 z-[5] w-32"
      >
        <motion.div
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/cloud.webp"
            alt=""
            width={240}
            height={120}
            className="w-full h-auto opacity-80"
          />
        </motion.div>
      </RevealOnScroll>

      {/* Groom (Yuvan) */}
      <div className="relative z-10 max-w-[340px] mx-auto mb-10">
        <RevealOnScroll delay={0}>
          <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden border border-[#562826]/12 bg-[#F7F3DD] mb-5">
            <Image
              src="/new_photos/bg_avatar_pria.png"
              alt="Yuvan Adika Putra"
              fill
              sizes="(max-width: 480px) 100vw, 340px"
              className="object-cover object-center"
            />
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#FFFDEE] via-[#FFFDEE]/40 to-transparent z-10" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#FFFDEE] via-[#FFFDEE]/50 to-transparent z-10" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <h3 className="font-script text-5xl text-[#562826] font-normal leading-tight mb-1">
            Yuvan
          </h3>
          <h4 className="font-elegant text-xl font-medium text-[#562826]">
            Yuvan Adika Putra, S.Pd
          </h4>
          <p className="font-body text-sm text-[#7A4B49] mt-3 leading-relaxed">
            Putra pertama dari
            <br />
            <span className="font-medium text-[#562826]">
              Bpk. Budi Laksana, S.E
            </span>{" "}
            &amp;{" "}
            <span className="font-medium text-[#562826]">Ibu Rini Asih</span>
            <br />
            <span className="text-xs text-[#966A68]">Wates, Kediri</span>
          </p>

          <a
            href="https://www.instagram.com/yuvan_adika"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 h-9 px-4 bg-[#F7F3DD] border border-[#562826]/15 rounded-lg font-body text-xs font-medium text-[#562826] hover:bg-[#EFE9CE] transition-colors duration-150"
          >
            <InstagramIcon className="w-4 h-4 text-[#7A4B49]" />
            <span>@yuvan_adika</span>
          </a>
        </RevealOnScroll>
      </div>

      {/* Separator / Animated Butterfly */}
      <RevealOnScroll delay={0.05}>
        <div className="my-8 flex flex-col items-center justify-center">
          <Image
            src="/2025/06/kupu.gif"
            alt="Kupu-kupu"
            width={56}
            height={56}
            className="w-12 h-12 object-contain"
            unoptimized
          />
          <span className="font-script text-4xl text-[#B89434] leading-none mt-1">
            &amp;
          </span>
        </div>
      </RevealOnScroll>

      {/* Bride (Safira) */}
      <div className="relative z-10 max-w-[340px] mx-auto">
        <RevealOnScroll delay={0}>
          <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden border border-[#562826]/12 bg-[#F7F3DD] mb-5">
            <Image
              src="/new_photos/bg_avatar_wanita.png"
              alt="Safira Tiara Putri"
              fill
              sizes="(max-width: 480px) 100vw, 340px"
              className="object-cover object-center"
            />
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#FFFDEE] via-[#FFFDEE]/40 to-transparent z-10" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#FFFDEE] via-[#FFFDEE]/50 to-transparent z-10" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <h3 className="font-script text-5xl text-[#562826] font-normal leading-tight mb-1">
            Safira
          </h3>
          <h4 className="font-elegant text-xl font-medium text-[#562826]">
            Safira Tiara Putri, S.H
          </h4>
          <p className="font-body text-sm text-[#7A4B49] mt-3 leading-relaxed">
            Putri kedua dari
            <br />
            <span className="font-medium text-[#562826]">
              (Alm.) Bpk. Bambang Irianto, S.E
            </span>{" "}
            &amp;{" "}
            <span className="font-medium text-[#562826]">
              Ibu Rr. Elok Dwi Pudjirahajoe, S.H
            </span>
            <br />
            <span className="text-xs text-[#966A68]">Menganti, Gresik</span>
          </p>

          <a
            href="https://www.instagram.com/safiratiara_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 h-9 px-4 bg-[#F7F3DD] border border-[#562826]/15 rounded-lg font-body text-xs font-medium text-[#562826] hover:bg-[#EFE9CE] transition-colors duration-150"
          >
            <InstagramIcon className="w-4 h-4 text-[#7A4B49]" />
            <span>@safiratiara_</span>
          </a>
        </RevealOnScroll>
      </div>

      {/* Bottom cloud ornament (on loop + reveal) */}
      <RevealOnScroll
        direction="up"
        delay={0.15}
        className="pointer-events-none relative z-20 -mx-6 -mb-14 mt-8"
      >
        <motion.div
          animate={{ x: [-12, 12, -12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/bottomcloud.webp"
            alt=""
            width={960}
            height={300}
            sizes="(max-width: 480px) 100vw, 480px"
            className="w-full h-auto block opacity-95 scale-125 origin-bottom"
          />
        </motion.div>
      </RevealOnScroll>
    </section>
  );
}
