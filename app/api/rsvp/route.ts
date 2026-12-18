import { NextResponse } from "next/server";
import { containsBadWord } from "@/lib/badwords";

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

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

  try {
    const body = await request.json();
    const { name, attendance, message, timestamp } = body;

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi." },
        { status: 400 },
      );
    }

    if (containsBadWord(name) || containsBadWord(message)) {
      return NextResponse.json(
        { error: "Mohon gunakan kata-kata yang sopan pada nama dan ucapan." },
        { status: 400 },
      );
    }

    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, attendance, message, timestamp }),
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
