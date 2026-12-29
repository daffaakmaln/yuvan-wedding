"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import CoverModal from "@/components/CoverModal";
import BumperVideo from "@/components/BumperVideo";
import AudioPlayer from "@/components/AudioPlayer";
import BottomNav from "@/components/BottomNav";
import HeroSection from "@/components/HeroSection";
import CoupleSection from "@/components/CoupleSection";
import EventSection from "@/components/EventSection";
import LoveStory from "@/components/LoveStory";
import GallerySection from "@/components/GallerySection";
import PreweddingVideoSection from "@/components/PreweddingVideoSection";
import GiftSection from "@/components/GiftSection";
import GiftAddressSection from "@/components/GiftAddressSection";
import RsvpSection from "@/components/RsvpSection";
import FooterSection from "@/components/FooterSection";

function InvitationContent() {
  const searchParams = useSearchParams();
  const rawGuest =
    searchParams.get("to") ||
    searchParams.get("dear") ||
    searchParams.get("kepada") ||
    "Tamu Undangan";

  let guestName = rawGuest;
  try {
    guestName = decodeURIComponent(rawGuest);
  } catch {
    guestName = rawGuest;
  }
  guestName = guestName.replace(/_/g, " ").slice(0, 60);

  const [isOpened, setIsOpened] = useState(false);
  const [showBumper, setShowBumper] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setShowBumper(true);
    setIsPlaying(true);
  };

  const handleFinishBumper = () => {
    setShowBumper(false);
  };

  const handleToggleAudio = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <main className="min-h-screen w-full flex justify-center bg-[#3A1A19] relative">
      {/* Subtle desktop backdrop */}
      <div className="fixed inset-0 z-0 opacity-15 hidden md:block pointer-events-none">
        <Image
          src="/new_photos/1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover blur-2xl"
        />
      </div>

      {/* Main mobile viewport container (max 480px, #FFFDEE ivory paper) */}
      <div className="relative z-10 w-full max-w-[480px] min-h-screen bg-[#FFFDEE] text-[#562826] border-x border-[#E9C763]/25 overflow-x-hidden">
        <CoverModal
          isOpen={isOpened}
          onOpen={handleOpenInvitation}
          guestName={guestName}
        />

        <BumperVideo isVisible={showBumper} onFinish={handleFinishBumper} />

        {isOpened && (
          <AudioPlayer isPlaying={isPlaying} onToggle={handleToggleAudio} />
        )}

        {isOpened && !showBumper && <BottomNav />}

        {isOpened && !showBumper && (
          <div className="pb-20">
            <HeroSection />
            <CoupleSection />
            <EventSection />
            <LoveStory />
            <GallerySection />
            {/* <PreweddingVideoSection /> */}
            <GiftSection />
            {/* <GiftAddressSection /> */}
            <RsvpSection />
            <FooterSection />
          </div>
        )}
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#3A1A19]" />}>
      <InvitationContent />
    </Suspense>
  );
}
