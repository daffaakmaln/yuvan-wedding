"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";
import { GununganMark, WayangDivider } from "./WayangOrnaments";

// Ganti dengan ID video YouTube Anda (bagian setelah v= atau youtu.be/)
const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";

export default function PreweddingVideoSection() {
  return (
    <section
      id="video"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#562826]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/1event.png"
          alt=""
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center"
        />
      </div>

      {/* Cloud ornaments */}
      <RevealOnScroll
        direction="left"
        delay={0.1}
        className="pointer-events-none absolute -left-8 top-10 z-10 w-28"
      >
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/resepsicloud.webp"
            alt=""
            width={180}
            height={140}
            className="w-full h-auto opacity-90"
          />
        </motion.div>
      </RevealOnScroll>

      <RevealOnScroll
        direction="right"
        delay={0.15}
        className="pointer-events-none absolute -right-6 bottom-8 z-10 w-28"
      >
        <motion.div
          animate={{ x: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/akadcloud.webp"
            alt=""
            width={180}
            height={100}
            className="w-full h-auto opacity-90"
          />
        </motion.div>
      </RevealOnScroll>

      <div className="relative z-20 max-w-[360px] mx-auto">
        <RevealOnScroll delay={0}>
          <div className="flex justify-center mb-2">
            <Image
              src="/giving.svg"
              alt="Ornamen Video Prewedding"
              width={64}
              height={64}
              className="w-16 h-16 object-contain"
            />
          </div>
          <p className="font-body text-xs text-[#E9C763] mb-1">
            Cerita Dalam Gerak
          </p>
          <h2 className="font-elegant text-3xl font-medium text-[#FFFDEE]">
            Video Prewedding
          </h2>
          <WayangDivider className="my-5 opacity-75" />
        </RevealOnScroll>

        {/* Video Frame with Outer Wayang Corner Ornament */}
        <RevealOnScroll delay={0.08}>
          <div className="relative w-full aspect-video">
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E9C763]/35 bg-[#3A1A19] shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
              <iframe
                title="Video Prewedding Yuvan & Safira"
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -inset-3 z-10"
            >
              <Image
                src="/mapframe.png"
                alt=""
                fill
                sizes="384px"
                className="object-fill"
              />
            </motion.div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
