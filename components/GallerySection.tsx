"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

const galleryImages = [
  "/new_photos/1.jpg",
  "/new_photos/2.jpg",
  "/new_photos/3.jpg",
  "/new_photos/4.jpg",
  "/new_photos/5.jpg",
  "/new_photos/6.jpg",
  "/new_photos/7.jpg",
  "/new_photos/8.jpg",
  "/new_photos/9.jpg",
  "/new_photos/10.jpg",
  "/new_photos/11.jpg",
  "/new_photos/12.jpg",
];

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + galleryImages.length) % galleryImages.length,
      );
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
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
          <p className="font-body text-xs text-[#7A4B49] max-w-[300px] mx-auto mb-8 leading-relaxed">
            Potret singkat perjalanan kami menuju hari bahagia.
          </p>
        </RevealOnScroll>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 gap-3 max-w-[360px] mx-auto">
          {galleryImages.map((src, idx) => {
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
                  duration: 3,
                  delay: isWide ? 0 : fromLeft ? 0 : 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  isWide ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
                }
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Lihat foto prewedding ${idx + 1}`}
                  className="relative block w-full h-full rounded-xl overflow-hidden border border-[#562826]/12 bg-[#F7F3DD] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#562826]"
                >
                  <Image
                    src={src}
                    alt={`Prewedding Yuvan dan Safira ${idx + 1}`}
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
                src={galleryImages[lightboxIndex]}
                alt={`Foto prewedding ${lightboxIndex + 1}`}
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
