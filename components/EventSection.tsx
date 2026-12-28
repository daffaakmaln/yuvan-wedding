"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Calendar, Clock, Navigation } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const MAP_URL = "https://maps.app.goo.gl/TvrqxtSGo73abqH18?g_st=aw";
const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Gedung+Balai+Desa+Sumberagung+Wates+Kediri&t=&z=15&ie=UTF8&iwloc=&output=embed";
const VENUE_NAME = "Gedung Serbaguna Balai Desa Sumberagung";
const VENUE_AREA = "Kec. Wates, Kab. Kediri";

export default function EventSection() {
  return (
    <section
      id="event"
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

      <div className="relative z-10">
        <RevealOnScroll delay={0}>
          <p className="font-body text-xs text-[#E9C763] mb-1">
            Waktu dan Lokasi
          </p>
          <h2 className="font-elegant text-3xl font-medium text-[#FFFDEE] mb-6">
            Rangkaian Acara
          </h2>

          {/* Printed-card inspired date emblem */}
          <div className="max-w-[340px] mx-auto mb-8 py-4 border-y border-[#E9C763]/25 grid grid-cols-3 items-center gap-2">
            <div className="text-center">
              <p className="font-body text-xs text-[#E9C763]/90">Akad Nikah</p>
              <p className="font-body text-xs font-medium text-[#FFFDEE] tabular-nums mt-0.5">
                08.00 – 10.00
              </p>
            </div>
            <div className="border-x border-[#E9C763]/25 px-2">
              <p className="font-body text-xs text-[#E9C763]/90">Minggu</p>
              <p className="font-elegant text-4xl font-medium text-[#FFFDEE] leading-none my-1 tabular-nums">
                31
              </p>
              <p className="font-body text-xs text-[#E9C763]/90 tabular-nums">
                Januari 2027
              </p>
            </div>
            <div className="text-center">
              <p className="font-body text-xs text-[#E9C763]/90">Resepsi</p>
              <p className="font-body text-xs font-medium text-[#FFFDEE] tabular-nums mt-0.5">
                12.00 – 15.00
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Interactive Google Map + Outer Corner Frame + Directions */}
        <RevealOnScroll delay={0.06} className="mb-8">
          <div className="max-w-[360px] mx-auto">
            <div className="relative w-full h-[240px]">
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E9C763]/35 bg-[#3A1A19]">
                <iframe
                  title={`Peta lokasi ${VENUE_NAME}`}
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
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

            <p className="mt-4 font-elegant text-lg font-medium text-[#FFFDEE]">
              {VENUE_NAME}
            </p>
            <p className="font-body text-xs text-[#E9C763]/85 mt-0.5">
              {VENUE_AREA}
            </p>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 mt-4 h-10 px-5 bg-[#E9C763] hover:bg-[#DFBC54] active:scale-[0.98] text-[#562826] rounded-lg font-body text-xs font-medium transition-[background-color,transform] duration-150"
            >
              <Navigation
                className="w-4 h-4 text-[#562826]"
                strokeWidth={1.5}
              />
              <span>Buka di Google Maps</span>
            </a>
          </div>
        </RevealOnScroll>

        {/* Event Cards */}
        <div className="space-y-8 max-w-[360px] mx-auto">
          <RevealOnScroll delay={0.1}>
            <div className="relative bg-[#FFFDEE] rounded-2xl p-6 border border-[#E9C763]/35 text-center">
              {/* Wayang Akad (left) */}
              <RevealOnScroll
                direction="left"
                delay={0.15}
                className="pointer-events-none absolute -left-8 -top-3 z-20 w-24"
              >
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src="/akad.webp"
                    alt=""
                    width={160}
                    height={220}
                    className="w-full h-auto"
                  />
                </motion.div>
              </RevealOnScroll>

              {/* Akad Cloud (top right) */}
              <RevealOnScroll
                direction="right"
                delay={0.2}
                className="pointer-events-none absolute -right-5 -top-5 z-20 w-28"
              >
                <motion.div
                  animate={{ x: [0, -8, 0] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src="/akadcloud.webp"
                    alt=""
                    width={180}
                    height={100}
                    className="w-full h-auto"
                  />
                </motion.div>
              </RevealOnScroll>

              <h3 className="font-elegant text-2xl font-bold text-[#562826]">
                Akad Nikah
              </h3>
              <p className="font-body text-xs text-[#7A4B49] mt-1 mb-4">
                Pemberkatan dan Ijab Kabul
              </p>

              <div className="space-y-2 font-body text-sm text-[#562826]">
                <div className="flex items-center justify-center gap-2">
                  <Calendar
                    className="w-4 h-4 text-[#7A4B49]"
                    strokeWidth={1.5}
                  />
                  <span className="font-semibold">Minggu, 31 Januari 2027</span>
                </div>
                <div className="flex items-center justify-center gap-2 tabular-nums">
                  <Clock className="w-4 h-4 text-[#7A4B49]" strokeWidth={1.5} />
                  <span className="font-medium">08.00 – 10.00 WIB</span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.14}>
            <div className="relative bg-[#FFFDEE] rounded-2xl p-6 border border-[#E9C763]/35 text-center">
              {/* Resepsi Cloud + Gunungan (top left) */}
              <RevealOnScroll
                direction="left"
                delay={0.15}
                className="pointer-events-none absolute -left-9 -top-7 z-20 w-28"
              >
                <motion.div
                  animate={{ x: [0, 8, 0] }}
                  transition={{
                    duration: 7.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src="/resepsicloud.webp"
                    alt=""
                    width={180}
                    height={140}
                    className="w-full h-auto"
                  />
                </motion.div>
              </RevealOnScroll>

              <h3 className="font-elegant text-2xl font-bold text-[#562826]">
                Resepsi Pernikahan
              </h3>
              <p className="font-body text-xs text-[#7A4B49] mt-1 mb-4">
                Walimatul &rsquo;Ursy
              </p>

              <div className="space-y-3 font-body text-sm text-[#562826]">
                <div className="flex items-center justify-center gap-2">
                  <Calendar
                    className="w-4 h-4 text-[#7A4B49]"
                    strokeWidth={1.5}
                  />
                  <span className="font-semibold">Minggu, 31 Januari 2027</span>
                </div>

                <div className="text-left bg-[#F7F3DD] rounded-xl px-4 py-3 space-y-2 border border-[#562826]/10 text-xs">
                  <div className="flex justify-between gap-2 tabular-nums">
                    <span className="text-[#7A4B49] font-medium">
                      12.00 – 13.00 WIB
                    </span>
                    <span className="text-[#562826]">Sesi Pertama</span>
                  </div>
                  <div className="flex justify-between gap-2 tabular-nums">
                    <span className="text-[#7A4B49] font-medium">
                      13.00 – 14.00 WIB
                    </span>
                    <span className="text-[#562826]">Sesi Kedua</span>
                  </div>
                  <div className="flex justify-between gap-2 tabular-nums">
                    <span className="text-[#7A4B49] font-medium">
                      14.00 – 15.00 WIB
                    </span>
                    <span className="text-[#562826]">Sesi Ketiga</span>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* Wayang Resepsi menempel di sisi kanan layar/device */}
      <RevealOnScroll
        direction="right"
        delay={0.2}
        className="pointer-events-none absolute -right-16 bottom-6 z-20 w-40"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [4, -4, 4] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/resepsi.webp"
            alt=""
            width={240}
            height={330}
            className="w-full h-auto"
          />
        </motion.div>
      </RevealOnScroll>
    </section>
  );
}
