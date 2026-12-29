"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

const yuvanPhotos = ["/yuvan/1.jpeg", "/yuvan/2.jpeg", "/yuvan/3.jpeg"];
const safiraPhotos = ["/safira/1.jpeg", "/safira/2.jpeg", "/safira/3.jpeg"];

interface PhotoWheelProps {
  photos: string[];
  altPrefix: string;
}

function PhotoWheel({ photos, altPrefix }: PhotoWheelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = photos.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 15_000);
    return () => clearInterval(timer);
  }, [activeIndex, total]);

  const getSlotStyle = (idx: number) => {
    const rel = (idx - activeIndex + total) % total;
    if (rel === 0) {
      // Center
      return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 20, opacity: 1 };
    }
    if (rel === 1) {
      // Right
      return {
        x: 155,
        y: 16,
        rotate: 10,
        scale: 0.85,
        zIndex: 10,
        opacity: 0.88,
      };
    }
    // Left (rel === 2)
    return {
      x: -155,
      y: 16,
      rotate: -10,
      scale: 0.85,
      zIndex: 10,
      opacity: 0.88,
    };
  };

  return (
    <div className="relative w-full mb-5 select-none">
      {/* Wheel Stage */}
      <div className="relative h-[300px] w-full flex items-center justify-center">
        {photos.map((src, idx) => {
          const style = getSlotStyle(idx);
          const rel = (idx - activeIndex + total) % total;
          const isCenter = rel === 0;

          return (
            <motion.div
              key={src}
              animate={{
                x: style.x,
                y: style.y,
                rotate: style.rotate,
                scale: style.scale,
                opacity: style.opacity,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ zIndex: style.zIndex }}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40) next();
                else if (info.offset.x > 40) prev();
              }}
              onClick={() => {
                if (rel === 1) next();
                else if (rel === 2) prev();
              }}
              className={`absolute w-[200px] aspect-[3/4] rounded-2xl overflow-hidden border bg-[#F7F3DD] shadow-[0_10px_28px_rgba(86,40,38,0.22)] ${
                isCenter
                  ? "border-[#E9C763]/70 cursor-grab active:cursor-grabbing"
                  : "border-[#562826]/20 cursor-pointer"
              }`}
            >
              <Image
                src={src}
                alt={`${altPrefix} ${idx + 1}`}
                fill
                sizes="200px"
                className="object-cover object-center pointer-events-none"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Controls: <  • • •  > */}
      <div className="flex items-center justify-center gap-4 mt-3">
        <button
          type="button"
          onClick={prev}
          aria-label={`Foto ${altPrefix} sebelumnya`}
          className="w-8 h-8 rounded-full bg-[#FFFDEE] border border-[#562826]/20 flex items-center justify-center text-[#562826] hover:bg-[#F7F3DD] active:scale-95 transition-[background-color,transform] duration-150 cursor-pointer shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-2">
          {photos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih foto ${altPrefix} ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-6 bg-[#562826]"
                  : "w-2 bg-[#562826]/25 hover:bg-[#562826]/45"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label={`Foto ${altPrefix} berikutnya`}
          className="w-8 h-8 rounded-full bg-[#FFFDEE] border border-[#562826]/20 flex items-center justify-center text-[#562826] hover:bg-[#F7F3DD] active:scale-95 transition-[background-color,transform] duration-150 cursor-pointer shadow-sm"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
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
      <div className="relative z-10 max-w-[360px] mx-auto mb-10">
        <RevealOnScroll delay={0}>
          <PhotoWheel photos={yuvanPhotos} altPrefix="Yuvan Adika Putra" />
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
      <div className="relative z-10 max-w-[360px] mx-auto">
        <RevealOnScroll delay={0}>
          <PhotoWheel photos={safiraPhotos} altPrefix="Safira Tiara Putri" />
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
