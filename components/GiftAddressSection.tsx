"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Copy, Check } from "lucide-react";
import { motion } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";
import { GununganMark, WayangDivider } from "./WayangOrnaments";

const GIFT_ADDRESS =
  "Jl. Raya Tawang No.88, Tawang, Kec. Wates, Kabupaten Kediri, Jawa Timur 64174";

export default function GiftAddressSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(GIFT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="gift-address"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/background.png"
          alt=""
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center opacity-20"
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
              src="/gift.svg"
              alt=""
              width={30}
              height={30}
              className="w-20 h-20 opacity-90"
            />
          </div>
          <h2 className="font-elegant text-3xl font-semibold text-[#562826]">
            Alamat Pengiriman Kado
          </h2>
          <p className="font-body text-sm text-[#7A4B49] max-w-[330px] mx-auto leading-relaxed mt-3">
            Jika Bapak/Ibu/Saudara/i berkenan mengirimkan tanda kasih berupa
            kado fisik, dapat dikirimkan melalui alamat berikut.
          </p>
          <WayangDivider className="my-5" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <div className="bg-white rounded-2xl p-6 border border-[#562826]/15 shadow-[0_8px_24px_rgba(86,40,38,0.08)] text-center">
            <div className="flex justify-center mb-3">
              <Image
                src="/giving.svg"
                alt="Alamat Pengiriman Kado"
                width={80}
                height={80}
                className="w-30 h-30 object-contain"
              />
            </div>

            <p className="font-elegant text-lg font-semibold text-[#562826] mb-1">
              Yuvan &amp; Safira
            </p>
            <p className="font-body text-sm text-[#7A4B49] leading-relaxed mb-5">
              {GIFT_ADDRESS}
            </p>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#562826] hover:bg-[#461F1D] active:scale-[0.98] text-[#FFFDEE] rounded-lg font-body text-xs font-medium transition-[background-color,transform] duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#E9C763]" strokeWidth={1.5} />
                  <span>Alamat Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#E9C763]" strokeWidth={1.5} />
                  <span>Salin Alamat</span>
                </>
              )}
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
