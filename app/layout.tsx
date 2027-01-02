import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const juliettaMessie = localFont({
  src: "../public/fonts/Julietta-Messie-Demo.otf",
  variable: "--font-julietta",
  display: "swap",
});

const cormorant = localFont({
  src: "../public/fonts/Cormorant-Regular.otf",
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-body",
  display: "swap",
});

const blostaScript = localFont({
  src: "../public/fonts/Blosta-Script.otf",
  variable: "--font-blosta",
  display: "swap",
});

const cotoris = localFont({
  src: "../public/fonts/Cotoris.otf",
  variable: "--font-cotoris",
  display: "swap",
});

const radley = localFont({
  src: "../public/fonts/Radley-Regular.ttf",
  variable: "--font-radley",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.weddingyuvansafira.web.id"),

  title: "The Wedding of Yuvan & Safira",

  description:
    "Undangan Pernikahan Yuvan Adika Putra & Safira Tiara Putri — Minggu, 31 Januari 2027",

  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "The Wedding of Yuvan & Safira",
    url: "https://www.weddingyuvansafira.web.id",
    title: "The Wedding of Yuvan & Safira",
    description: "Minggu, 31 Januari 2027 — Wates, Kediri",
    images: [
      {
        url: "/thumbnail.jpg",
        width: 717,
        height: 1198,
        alt: "The Wedding of Yuvan & Safira",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "The Wedding of Yuvan & Safira",
    description: "Minggu, 31 Januari 2027 — Wates, Kediri",
    images: ["/thumbnail.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${juliettaMessie.variable} ${cormorant.variable} ${plusJakarta.variable} ${blostaScript.variable} ${cotoris.variable} ${radley.variable}`}
    >
      <body className="bg-[#3A1A19] text-[#562826] font-body antialiased selection:bg-[#E9C763]/40 selection:text-[#562826]">
        {children}
      </body>
    </html>
  );
}
