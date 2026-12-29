"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Gift, Copy, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

interface BankAccount {
  id: string;
  bank: string;
  logo: string;
  number: string;
}

interface CoupleGiftSlide {
  role: string;
  holder: string;
  accounts: BankAccount[];
}

const slides: CoupleGiftSlide[] = [
  {
    role: "Pria",
    holder: "Yuvan Adika Putra",
    accounts: [
      {
        id: "yuvan-mandiri",
        bank: "MANDIRI",
        logo: "/mandiri.svg",
        number: "1710007853776",
      },
      {
        id: "yuvan-bca",
        bank: "BCA",
        logo: "/bca.svg",
        number: "0336664777",
      },
    ],
  },
  {
    role: "Wanita",
    holder: "Safira Tiara Putri",
    accounts: [
      {
        id: "safira-mandiri",
        bank: "MANDIRI",
        logo: "/mandiri.svg",
        number: "1410023262587",
      },
      {
        id: "safira-bca",
        bank: "BCA",
        logo: "/bca.svg",
        number: "6733098398",
      },
    ],
  },
];

export default function GiftSection() {
  const [showGift, setShowGift] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2500);
  };

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);

  const current = slides[activeSlide];

  return (
    <section
      id="gift"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]"
    >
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
            src="/envelope.svg"
            alt="envel"
            width={100}
            height={100}
            className="w-24 h-24 object-contain"
            unoptimized
          />
        </div>
        <p className="font-elegant text-sm text-[#7A4B49] mb-1">Tanda Kasih</p>
        <h2 className="font-elegant text-3xl font-semibold text-[#562826] mb-3">
          Amplop Digital
        </h2>
        <p className="font-elegant text-base text-[#7A4B49] max-w-[340px] mx-auto leading-relaxed mb-6">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika
          ingin memberikan tanda kasih secara non-tunai, Anda dapat menggunakan
          rekening berikut.
        </p>

        <button
          type="button"
          onClick={() => setShowGift(!showGift)}
          className="inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#562826] hover:bg-[#461F1D] active:scale-[0.98] text-[#FFFDEE] rounded-lg font-elegant text-sm font-medium transition-[background-color,transform] duration-150 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-[#E9C763]" strokeWidth={1.5} />
          <span>{showGift ? "Tutup Rekening" : "Lihat Nomor Rekening"}</span>
        </button>
      </RevealOnScroll>

      {/* Slider Card */}
      <AnimatePresence initial={false}>
        {showGift && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, ease: "easeOut" },
            }}
            className="overflow-hidden max-w-[360px] mx-auto"
          >
            <div className="pt-6">
              {/* Role Tabs + Arrows */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Slide sebelumnya"
                  className="w-8 h-8 rounded-full bg-white border border-[#562826]/15 flex items-center justify-center text-[#562826] hover:bg-[#F7F3DD] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>

                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.role}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`px-3 py-1 rounded-full font-elegant text-sm transition-colors cursor-pointer ${
                        activeSlide === idx
                          ? "bg-[#562826] text-[#FFFDEE] font-semibold"
                          : "bg-white text-[#7A4B49] border border-[#562826]/15 hover:text-[#562826]"
                      }`}
                    >
                      {s.role}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Slide berikutnya"
                  className="w-8 h-8 rounded-full bg-white border border-[#562826]/15 flex items-center justify-center text-[#562826] hover:bg-[#F7F3DD] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* White Slide Container */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.holder}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white rounded-2xl p-5 border border-[#562826]/15 shadow-[0_8px_24px_rgba(86,40,38,0.08)] text-left"
                >
                  <div className="border-b border-[#562826]/10 pb-3 mb-4 text-center">
                    <p className="font-elegant text-xs text-[#7A4B49]">
                      Mempelai {current.role}
                    </p>
                    <h3 className="font-elegant text-2xl font-semibold text-[#562826]">
                      {current.holder}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {current.accounts.map((acc) => {
                      const isCopied = copiedId === acc.id;
                      return (
                        <div
                          key={acc.id}
                          className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#562826]/15"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Logo Bank */}
                            <div className="w-14 h-9 rounded-lg bg-white border border-[#562826]/12 flex items-center justify-center p-1.5 shrink-0">
                              <Image
                                src={acc.logo}
                                alt={`Logo ${acc.bank}`}
                                width={48}
                                height={24}
                                className="w-full h-full object-contain"
                              />
                            </div>

                            <div className="min-w-0">
                              <span className="font-elegant text-xs text-[#7A4B49] block">
                                Bank {acc.bank}
                              </span>
                              <span className="font-mono text-base font-semibold text-[#562826] tracking-wide tabular-nums block truncate">
                                {acc.number}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopy(acc.id, acc.number)}
                            className="inline-flex items-center gap-1.5 h-8 px-3 bg-[#562826] hover:bg-[#461F1D] active:scale-[0.98] text-[#FFFDEE] rounded-lg font-elegant text-xs font-medium transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  className="w-3.5 h-3.5 text-[#E9C763]"
                                  strokeWidth={1.5}
                                />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="w-3.5 h-3.5 text-[#E9C763]"
                                  strokeWidth={1.5}
                                />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
