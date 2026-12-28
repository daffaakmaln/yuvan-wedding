"use client";

import React from "react";
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function FooterSection() {
  return (
    <footer className="relative w-full text-center overflow-hidden bg-[#FFFDEE]">
      {/* Wayang penutup menentukan tinggi penuh footer sesuai panjang gambar */}
      <Image
        src="/footer.png"
        alt="Ornamen Wayang Penutup"
        width={960}
        height={1000}
        sizes="(max-width: 480px) 100vw, 480px"
        className="w-full h-auto block pointer-events-none select-none"
      />

      {/* Text block agak ke atas dengan container radial gradient lebar agar tidak terpotong */}
      <div className="absolute inset-0 z-10 flex items-start justify-center px-3 pt-8">
        <div className="relative w-full max-w-[440px] mx-auto px-8 py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(255, 253, 238, 0.94) 0%, rgba(255, 253, 238, 0.75) 45%, rgba(255, 253, 238, 0) 74%)",
            }}
          />

          <RevealOnScroll delay={0}>
            <p className="font-body text-sm text-[#562826] leading-relaxed max-w-[320px] mx-auto mb-5">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
              kepada kedua mempelai.
            </p>

            <p className="font-elegant text-base font-medium text-[#562826] mb-8">
              Wassalamu&rsquo;alaikum Warahmatullahi Wabarakatuh
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <p className="font-body text-xs text-[#7A4B49] mb-2">
              Kami yang berbahagia
            </p>
            <h2 className="font-script text-5xl text-[#562826] font-normal leading-tight">
              Yuvan &amp; Safira
            </h2>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.12}>
            <div className="flex justify-center mt-4">
              <Image
                src="/chibi1.svg"
                alt="Chibi Yuvan dan Safira"
                width={160}
                height={160}
                className="w-50 h-auto object-contain"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </footer>
  );
}
