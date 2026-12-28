import { NextResponse } from "next/server";
import { containsBadWord } from "@/lib/badwords";

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

const ALLOWED_ATTENDANCE = new Set(["Hadir", "Tidak Hadir", "Ragu-Ragu"]);
const MAX_NAME_LENGTH = 60;
const MAX_MESSAGE_LENGTH = 400;

// Simple in-memory rate limit: max 5 submissions per IP per 60 seconds
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function sanitizeForSheets(value: string): string {
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

function getServerTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate(),
  )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export async function GET() {
  if (!GOOGLE_SCRIPT_URL) {
    return NextResponse.json(
      { error: "GOOGLE_SCRIPT_URL belum dikonfigurasi." },
      { status: 500 },
    );
  }

  try {
    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Gagal mengambil data dari Google Sheets." },
        { status: res.status },
      );
    }

    const json = await res.json();
    return NextResponse.json({ data: json.data ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menghubungi Google Sheets." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  if (!GOOGLE_SCRIPT_URL) {
    return NextResponse.json(
      { error: "GOOGLE_SCRIPT_URL belum dikonfigurasi." },
      { status: 500 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Silakan coba lagi sebentar." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";
    const rawMessage =
      typeof body?.message === "string" ? body.message.trim() : "";
    const rawAttendance =
      typeof body?.attendance === "string" ? body.attendance : "Hadir";

    if (!rawName || !rawMessage) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi." },
        { status: 400 },
      );
    }

    if (
      rawName.length > MAX_NAME_LENGTH ||
      rawMessage.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        {
          error: `Nama maksimal ${MAX_NAME_LENGTH} karakter dan ucapan maksimal ${MAX_MESSAGE_LENGTH} karakter.`,
        },
        { status: 400 },
      );
    }

    if (!ALLOWED_ATTENDANCE.has(rawAttendance)) {
      return NextResponse.json(
        { error: "Status kehadiran tidak valid." },
        { status: 400 },
      );
    }

    if (containsBadWord(rawName) || containsBadWord(rawMessage)) {
      return NextResponse.json(
        { error: "Mohon gunakan kata-kata yang sopan pada nama dan ucapan." },
        { status: 400 },
      );
    }

    const payload = {
      name: sanitizeForSheets(rawName),
      attendance: rawAttendance,
      message: sanitizeForSheets(rawMessage),
      timestamp: getServerTimestamp(),
    };

    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Gagal menyimpan data ke Google Sheets." },
        { status: res.status },
      );
    }

    const json = await res.json();
    return NextResponse.json({ success: true, data: json.data });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menyimpan ke Google Sheets." },
      { status: 500 },
    );
  }
}
