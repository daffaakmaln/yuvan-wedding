"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";
import { WayangDivider } from "./WayangOrnaments";

const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";

const preweddingImages = Array.from(
  { length: 12 },
  (_, i) => `/prewedding/${i + 1}.webp`,
);

const lamaranImages = Array.from(
  { length: 12 },
  (_, i) => `/new_photos/${i + 1}.jpg`,
);

type GalleryTab = "prewedding" | "lamaran";

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<GalleryTab>("prewedding");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentImages =
    activeTab === "prewedding" ? preweddingImages : lamaranImages;

  const handleSwitchTab = (tab: GalleryTab) => {
    setActiveTab(tab);
    setLightboxIndex(null);
  };

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + currentImages.length) % currentImages.length,
      );
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % currentImages.length);
    }
  };

  return (
    <section className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]">
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/gallery2.png"
          alt=""
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10">
        <RevealOnScroll delay={0}>
          <h2 className="font-elegant text-3xl font-medium text-[#562826] mb-2">
            <b>Our Gallery</b>
          </h2>
          <p className="font-body text-xs text-[#7A4B49] max-w-[300px] mx-auto mb-6 leading-relaxed">
            Potret singkat perjalanan kami menuju hari bahagia.
          </p>
        </RevealOnScroll>

        {/* Gallery Switcher: Prewedding (utama) & Lamaran */}
        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#F7F3DD] border border-[#562826]/15 mb-12">
          <button
            type="button"
            onClick={() => handleSwitchTab("prewedding")}
            className={`px-4 py-1.5 rounded-full font-body text-xs font-medium transition-colors duration-150 cursor-pointer ${
              activeTab === "prewedding"
                ? "bg-[#562826] text-[#FFFDEE]"
                : "text-[#7A4B49] hover:text-[#562826]"
            }`}
          >
            Prewedding
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab("lamaran")}
            className={`px-4 py-1.5 rounded-full font-body text-xs font-medium transition-colors duration-150 cursor-pointer ${
              activeTab === "lamaran"
                ? "bg-[#562826] text-[#FFFDEE]"
                : "text-[#7A4B49] hover:text-[#562826]"
            }`}
          >
            Lamaran
          </button>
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

        {/* Photo Grid */}
        <div
          key={activeTab}
          className="mt-3 grid grid-cols-2 gap-3 max-w-[360px] mx-auto"
        >
          {currentImages.map((src, idx) => {
            const isWide = idx === 0 || idx === 7;
            const fromLeft =
              idx === 0 ||
              (idx >= 1 && idx <= 6 && idx % 2 === 1) ||
              (idx >= 8 && idx % 2 === 0);

            return (
              <motion.div
                key={src}
                initial={{ opacity: 0, x: fromLeft ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 2.2,
                  delay: isWide ? 0 : fromLeft ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  isWide ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
                }
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Lihat foto ${activeTab} ${idx + 1}`}
                  className="relative block w-full h-full rounded-xl overflow-hidden border border-[#562826]/12 bg-[#F7F3DD] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#562826]"
                >
                  <Image
                    src={src}
                    alt={`${activeTab === "prewedding" ? "Prewedding" : "Lamaran"} Yuvan dan Safira ${idx + 1}`}
                    fill
                    sizes="(max-width: 480px) 50vw, 240px"
                    className="object-cover transition-opacity duration-200 hover:opacity-90"
                  />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#3A1A19]/95 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Tutup galeri"
              className="absolute top-5 right-5 text-[#FFFDEE] hover:text-[#E9C763] p-2 rounded-lg bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={prevImage}
              aria-label="Foto sebelumnya"
              className="absolute left-4 text-[#FFFDEE] hover:text-[#E9C763] p-2 rounded-lg bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] h-[72vh] rounded-xl overflow-hidden"
            >
              <Image
                src={currentImages[lightboxIndex]}
                alt={`Foto ${activeTab} ${lightboxIndex + 1}`}
                fill
                sizes="(max-width: 480px) 100vw, 420px"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Foto berikutnya"
              className="absolute right-4 text-[#FFFDEE] hover:text-[#E9C763] p-2 rounded-lg bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
