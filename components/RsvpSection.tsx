"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import RevealOnScroll from "./RevealOnScroll";

interface Comment {
  id: string;
  name: string;
  attendance: "Hadir" | "Tidak Hadir" | "Ragu-Ragu";
  message: string;
  timestamp: string;
}

const initialComments: Comment[] = [
  {
    id: "1",
    name: "Asih",
    attendance: "Hadir",
    message:
      "Selamat menikah Yuvan dan Safira. Semoga berlimpah kebahagiaan serta keberkahan dalam rumah tangganya, aamiin.",
    timestamp: "2026-10-10 17:20",
  },
  {
    id: "2",
    name: "Daffaakmal",
    attendance: "Hadir",
    message:
      "Selamat menempuh hidup baru, semoga langgeng, sakinah mawaddah warahmah, dan selalu diberi keberkahan.",
    timestamp: "2026-10-09 16:55",
  },
  {
    id: "3",
    name: "Manuel",
    attendance: "Hadir",
    message:
      "Selamat menempuh hidup yang baru. Semoga dilancarkan sampai hari akad dan seluruh rangkaian acaranya.",
    timestamp: "2026-10-09 14:12",
  },
];

export default function RsvpSection() {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<
    "Hadir" | "Tidak Hadir" | "Ragu-Ragu"
  >("Hadir");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (
          active &&
          json?.data &&
          Array.isArray(json.data) &&
          json.data.length > 0
        ) {
          setComments(json.data);
        }
      })
      .catch(() => {
        // Fallback ke initialComments jika API belum siap
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const formattedTimestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate(),
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    const payload = {
      name: name.trim(),
      attendance,
      message: message.trim(),
      timestamp: formattedTimestamp,
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal mengirim ucapan.");
      }

      const savedComment: Comment = json.data ?? {
        id: Date.now().toString(),
        ...payload,
      };

      setComments((prev) => [savedComment, ...prev]);
      setName("");
      setMessage("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Terjadi kesalahan. Coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative px-6 py-14 overflow-hidden bg-[#562826]"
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

      {/* Top ornament */}
      <RevealOnScroll delay={0}>
        <div className="flex justify-center mb-2">
          <Image
            src="/2025/06/Lampu-a-768x660.png"
            alt="Ornamen Lampu"
            width={140}
            height={120}
            className="w-24 opacity-90"
          />
        </div>

        <div className="text-center mb-6">
          <h2 className="font-elegant text-3xl font-medium text-[#FFFDEE]">
            Ucapan dan Doa
          </h2>
          <p className="font-body text-xs text-[#FFFDEE]/80 mt-1">
            Berikan doa restu dan konfirmasi kehadiran Anda
          </p>
        </div>
      </RevealOnScroll>

      {/* Top-right cloud & Left wayang ornaments around form */}
      <RevealOnScroll
        direction="right"
        delay={0.15}
        className="pointer-events-none absolute -right-4 top-28 z-20 w-28"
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
            className="w-full h-auto"
          />
        </motion.div>
      </RevealOnScroll>

      <RevealOnScroll
        direction="left"
        delay={0.15}
        className="pointer-events-none absolute -left-8 top-44 z-20 w-24"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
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

      {/* Form RSVP */}
      <RevealOnScroll delay={0.06}>
        <form
          onSubmit={handleSubmit}
          className="max-w-[360px] mx-auto space-y-4 text-left"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="font-body text-xs font-medium text-[#FFFDEE] block mb-1.5"
            >
              Nama
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full h-10 px-3.5 font-body text-sm bg-[#FFFDEE] text-[#562826] rounded-lg border border-[#E9C763]/35 focus:outline-none focus:ring-2 focus:ring-[#E9C763] placeholder:text-[#966A68]/70"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-attendance"
              className="font-body text-xs font-medium text-[#FFFDEE] block mb-1.5"
            >
              Kehadiran
            </label>
            <select
              id="rsvp-attendance"
              value={attendance}
              onChange={(e) =>
                setAttendance(
                  e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-Ragu",
                )
              }
              className="w-full h-10 px-3.5 font-body text-sm bg-[#FFFDEE] text-[#562826] rounded-lg border border-[#E9C763]/35 focus:outline-none focus:ring-2 focus:ring-[#E9C763]"
            >
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
              <option value="Ragu-Ragu">Insyaallah</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="font-body text-xs font-medium text-[#FFFDEE] block mb-1.5"
            >
              Ucapan dan Doa
            </label>
            <textarea
              id="rsvp-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan dan doa untuk kedua mempelai"
              className="w-full p-3.5 font-body text-sm bg-[#FFFDEE] text-[#562826] rounded-lg border border-[#E9C763]/35 focus:outline-none focus:ring-2 focus:ring-[#E9C763] placeholder:text-[#966A68]/70 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-10 bg-[#E9C763] hover:bg-[#DFBC54] active:scale-[0.98] text-[#562826] font-body font-medium text-xs rounded-lg transition-[background-color,transform] duration-150 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
          </button>

          {submitted && (
            <p className="font-body text-xs text-[#E9C763] text-center">
              Terima kasih atas doa dan ucapan Anda.
            </p>
          )}
          {errorMsg && (
            <p className="font-body text-xs text-red-300 text-center">
              {errorMsg}
            </p>
          )}
        </form>
      </RevealOnScroll>

      {/* Message Feed */}
      <RevealOnScroll delay={0.12} className="mt-8 relative">
        <div className="relative max-w-[360px] mx-auto bg-[#FFFDEE] rounded-2xl p-4 border border-[#E9C763]/35">
          {/* Resepsi Cloud + Gunungan (top left of feed) */}
          <RevealOnScroll
            direction="left"
            delay={0.15}
            className="pointer-events-none absolute -left-20 -bottom-12 z-20 w-28"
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
          <div className="max-h-[360px] overflow-y-auto pr-2 space-y-4 text-left divide-y divide-[#562826]/10">
            {comments.map((c, i) => (
              <div key={c.id} className={i !== 0 ? "pt-4" : ""}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-body font-medium text-sm text-[#562826]">
                    {c.name}
                  </h4>
                  <span className="font-body text-[11px] text-[#7A4B49] bg-[#F7F3DD] px-2 py-0.5 rounded-md border border-[#562826]/10">
                    {c.attendance}
                  </span>
                </div>
                <p className="font-body text-sm text-[#562826]/90 mt-1.5 leading-relaxed whitespace-pre-wrap">
                  {c.message}
                </p>
                <span className="font-mono text-[11px] text-[#966A68] mt-2 block tabular-nums">
                  {c.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Wayang Resepsi menempel di sisi kanan layar */}
      <RevealOnScroll
        direction="right"
        delay={0.2}
        className="pointer-events-none absolute -right-12 bottom-6 z-20 w-48"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [4, -4, 4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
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
