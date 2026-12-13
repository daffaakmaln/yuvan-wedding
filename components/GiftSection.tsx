"use client";

import React, { useState } from "react";
import { Gift, Copy, Check, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

export default function GiftSection() {
  const [showGift, setShowGift] = useState(false);
  const [copied, setCopied] = useState(false);

  const accountNumber = "1710015331112";
  const accountHolder = "Yuvan Adika Putra";
  const bankName = "Bank Mandiri";

  const handleCopy = () => {
    navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="gift"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]"
    >
      <RevealOnScroll delay={0}>
        <div className="flex justify-center mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#F7F3DD] border border-[#562826]/12 flex items-center justify-center text-[#562826]">
            <Gift className="w-5 h-5" strokeWidth={1.5} />
          </div>
        </div>
        <p className="font-body text-xs text-[#7A4B49] mb-1">Tanda Kasih</p>
        <h2 className="font-elegant text-3xl font-medium text-[#562826] mb-3">
          Amplop Digital
        </h2>
        <p className="font-body text-sm text-[#7A4B49] max-w-[340px] mx-auto leading-relaxed mb-6">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika
          ingin memberikan tanda kasih secara non-tunai, Anda dapat menggunakan
          rekening berikut.
        </p>

        <button
          type="button"
          onClick={() => setShowGift(!showGift)}
          className="inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#562826] hover:bg-[#461F1D] active:scale-[0.98] text-[#FFFDEE] rounded-lg font-body text-xs font-medium transition-[background-color,transform] duration-150 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-[#E9C763]" strokeWidth={1.5} />
          <span>{showGift ? "Tutup Rekening" : "Lihat Nomor Rekening"}</span>
        </button>
      </RevealOnScroll>

      {/* Account Card (Maroon & Gold physical card style) */}
      <AnimatePresence>
        {showGift && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[340px] mx-auto"
          >
            <div className="bg-[#562826] text-[#FFFDEE] rounded-2xl p-6 border border-[#E9C763]/35 text-left shadow-[0_8px_24px_rgba(86,40,38,0.16)]">
              <div className="flex justify-between items-center mb-6">
                <span className="font-body font-medium text-sm text-[#E9C763]">
                  {bankName}
                </span>
                <CreditCard
                  className="w-5 h-5 text-[#E9C763]/80"
                  strokeWidth={1.5}
                />
              </div>

              <div className="mb-5">
                <span className="font-body text-xs text-[#FFFDEE]/70 block mb-1">
                  Nomor Rekening
                </span>
                <span className="font-mono text-xl font-medium tracking-wider block text-[#FFFDEE] tabular-nums">
                  {accountNumber}
                </span>
              </div>

              <div className="flex justify-between items-end gap-3">
                <div>
                  <span className="font-body text-xs text-[#FFFDEE]/70 block mb-0.5">
                    Atas Nama
                  </span>
                  <span className="font-body font-medium text-sm text-[#FFFDEE]">
                    {accountHolder}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 h-8 px-3 bg-[#E9C763] hover:bg-[#DFBC54] active:scale-[0.98] text-[#562826] rounded-lg font-body text-xs font-medium transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
