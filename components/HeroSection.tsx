"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";
import Countdown from "./Countdown";
import { GununganMark, WayangDivider } from "./WayangOrnaments";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative px-6 pt-14 pb-0 text-center overflow-hidden bg-[#FFFDEE]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/background.png"
          alt=""
          fill
          priority
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center opacity-20"
        />
      </div>

      <div className="relative z-10">
        {/* Top chandelier ornament */}
        <RevealOnScroll delay={0}>
          <div className="flex justify-center mb-4">
            <Image
              src="/2025/06/Lampu-a-768x660.png"
              alt="Lampu Hias"
              width={160}
              height={138}
              className="w-28 opacity-90"
            />
          </div>
        </RevealOnScroll>

        {/* Greeting & Q.S. Ar-Rum : 21 */}
        <RevealOnScroll delay={0.05}>
          <p className="font-elegant text-xl text-[#562826] font-semibold mb-3">
            <b>Assalamu&rsquo;alaikum Warahmatullahi Wabarakatuh</b>
          </p>
          <p className="font-body text-sm text-[#7A4B49] leading-relaxed max-w-[360px] mx-auto mb-6">
            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
            Bapak/Ibu/Saudara/i untuk menghadiri pernikahan putra-putri kami.
          </p>
        </RevealOnScroll>

        {/* Couple Names in Julietta Messie */}
        <RevealOnScroll delay={0.1}>
          <div className="flex justify-center mb-3">
            <GununganMark className="w-8 h-12 text-[#B89434]" />
          </div>
          <h1 className="font-script text-6xl text-[#562826] font-normal leading-tight my-2">
            <b>Yuvan &amp; Safira</b>
          </h1>
          <p className="font-body text-lg text-[#562826] font-semibold mt-2">
            Minggu, 31 Januari 2027
          </p>
        </RevealOnScroll>

        {/* Countdown Timer */}
        <RevealOnScroll delay={0.15}>
          <Countdown />
        </RevealOnScroll>

        {/* Quote Ar-Rum : 21 from printed invitation */}
        <RevealOnScroll delay={0.2}>
          <WayangDivider />
          <p
            dir="rtl"
            lang="ar"
            className="text-2xl text-[#562826] leading-loose max-w-[360px] mx-auto mb-3 font-medium"
          >
            وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
            لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً
            ۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
          </p>
          <p className="font-body text-xs text-[#562826]/90 leading-relaxed max-w-[350px] mx-auto">
            &ldquo;Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia
            menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri
            agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa
            cinta dan kasih sayang. Sesungguhnya pada yang demikian itu
            benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang
            berpikir.&rdquo;
          </p>
          <p className="font-body text-xs text-[#562826] font-medium mt-2">
            Q.S. Ar-Rum: 21
          </p>
        </RevealOnScroll>

        {/* White peacock ornament */}
        <RevealOnScroll delay={0.22}>
          <div className="flex justify-center mt-8">
            <Image
              src="/2025/06/Merak-Putih-768x570.png"
              alt="Merak Putih"
              width={180}
              height={134}
              className="w-32 opacity-90"
            />
          </div>
        </RevealOnScroll>

        {/* Bottom Petal (z-10) & Wayang (z-20) full-width ornaments */}
        <RevealOnScroll delay={0.28} className="relative -mx-6 mt-8">
          <div className="relative w-full">
            <Image
              src="/petal.png"
              alt="Ornamen Petal"
              width={960}
              height={400}
              sizes="(max-width: 480px) 100vw, 480px"
              className="relative z-20 w-full h-auto block pointer-events-none"
            />
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 bottom-0 z-10 origin-bottom"
            >
              <Image
                src="/wayang.png"
                alt="Ornamen Wayang"
                width={960}
                height={400}
                sizes="(max-width: 480px) 100vw, 480px"
                className="w-full h-auto block pointer-events-none"
              />
            </motion.div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
