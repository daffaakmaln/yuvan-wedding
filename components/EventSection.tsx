"use client";

import React from "react";
import { Calendar, Clock, Navigation } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const MAP_URL = "https://maps.app.goo.gl/TvrqxtSGo73abqH18?g_st=aw";
const VENUE_NAME = "Gedung Balai Desa Sumberagung";
const VENUE_AREA = "Kec. Wates, Kab. Kediri";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MAP_IMAGE = `${BASE_PATH}/elementor/maps.png`;

export default function EventSection() {
  return (
    <section
      id="event"
      className="relative px-6 py-14 text-center overflow-hidden bg-[#FFFDEE]"
    >
      <RevealOnScroll delay={0}>
        <p className="font-body text-xs text-[#7A4B49] mb-1">Waktu dan Lokasi</p>
        <h2 className="font-elegant text-3xl font-medium text-[#562826] mb-6">
          Rangkaian Acara
        </h2>

        {/* Printed-card inspired date emblem */}
        <div className="max-w-[340px] mx-auto mb-8 py-4 border-y border-[#562826]/15 grid grid-cols-3 items-center gap-2">
          <div className="text-center">
            <p className="font-body text-xs text-[#7A4B49]">Akad Nikah</p>
            <p className="font-body text-xs font-medium text-[#562826] tabular-nums mt-0.5">
              08.00 – 10.00
            </p>
          </div>
          <div className="border-x border-[#562826]/15 px-2">
            <p className="font-body text-xs text-[#7A4B49]">Minggu</p>
            <p className="font-elegant text-4xl font-medium text-[#562826] leading-none my-1 tabular-nums">
              31
            </p>
            <p className="font-body text-xs text-[#7A4B49] tabular-nums">
              Januari 2027
            </p>
          </div>
          <div className="text-center">
            <p className="font-body text-xs text-[#7A4B49]">Resepsi</p>
            <p className="font-body text-xs font-medium text-[#562826] tabular-nums mt-0.5">
              12.00 – 15.00
            </p>
          </div>
        </div>
      </RevealOnScroll>

      {/* Static Map + Directions */}
      <RevealOnScroll delay={0.06} className="mb-8">
        <div className="max-w-[360px] mx-auto">
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka ${VENUE_NAME} di Google Maps`}
            className="block relative rounded-2xl overflow-hidden border border-[#562826]/15 bg-[#F7F3DD]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MAP_IMAGE}
              alt={`Peta lokasi ${VENUE_NAME}`}
              loading="lazy"
              className="w-full h-auto block"
            />
          </a>

          <p className="mt-4 font-elegant text-lg font-medium text-[#562826]">
            {VENUE_NAME}
          </p>
          <p className="font-body text-xs text-[#7A4B49] mt-0.5">
            {VENUE_AREA}
          </p>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-4 h-10 px-5 bg-[#562826] hover:bg-[#461F1D] active:scale-[0.98] text-[#FFFDEE] rounded-lg font-body text-xs font-medium transition-[background-color,transform] duration-150"
          >
            <Navigation className="w-4 h-4 text-[#E9C763]" strokeWidth={1.5} />
            <span>Buka di Google Maps</span>
          </a>
        </div>
      </RevealOnScroll>

      {/* Event Cards */}
      <div className="space-y-4 max-w-[360px] mx-auto">
        <RevealOnScroll delay={0.1}>
          <div className="bg-[#F7F3DD] rounded-2xl p-6 border border-[#562826]/12 text-center">
            <h3 className="font-elegant text-2xl font-medium text-[#562826]">
              Akad Nikah
            </h3>
            <p className="font-body text-xs text-[#7A4B49] mt-1 mb-4">
              Pemberkatan dan Ijab Kabul
            </p>

            <div className="space-y-2 font-body text-sm text-[#562826]">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4 text-[#7A4B49]" strokeWidth={1.5} />
                <span className="font-medium">Minggu, 31 Januari 2027</span>
              </div>
              <div className="flex items-center justify-center gap-2 tabular-nums">
                <Clock className="w-4 h-4 text-[#7A4B49]" strokeWidth={1.5} />
                <span>08.00 – 10.00 WIB</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.14}>
          <div className="bg-[#F7F3DD] rounded-2xl p-6 border border-[#562826]/12 text-center">
            <h3 className="font-elegant text-2xl font-medium text-[#562826]">
              Resepsi Pernikahan
            </h3>
            <p className="font-body text-xs text-[#7A4B49] mt-1 mb-4">
              Walimatul &rsquo;Ursy
            </p>

            <div className="space-y-3 font-body text-sm text-[#562826]">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4 text-[#7A4B49]" strokeWidth={1.5} />
                <span className="font-medium">Minggu, 31 Januari 2027</span>
              </div>

              <div className="text-left bg-[#FFFDEE] rounded-xl px-4 py-3 space-y-2 border border-[#562826]/10 text-xs">
                <div className="flex justify-between gap-2 tabular-nums">
                  <span className="text-[#7A4B49] font-medium">12.00 – 13.00 WIB</span>
                  <span className="text-[#562826]">Sesi Pertama</span>
                </div>
                <div className="flex justify-between gap-2 tabular-nums">
                  <span className="text-[#7A4B49] font-medium">13.00 – 14.00 WIB</span>
                  <span className="text-[#562826]">Sesi Kedua</span>
                </div>
                <div className="flex justify-between gap-2 tabular-nums">
                  <span className="text-[#7A4B49] font-medium">14.00 – 15.00 WIB</span>
                  <span className="text-[#562826]">Sesi Ketiga</span>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
