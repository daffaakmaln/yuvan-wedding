"use client";

import React, { useState, useEffect } from "react";
import { Home, Users, Calendar, Gift, MessageSquareText } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export default function BottomNav() {
  const [activeTab, setActiveTab] = useState("home");

  const navItems: NavItem[] = [
    { id: "home", label: "Beranda", icon: <Home className="w-[18px] h-[18px]" strokeWidth={1.5} /> },
    { id: "couple", label: "Mempelai", icon: <Users className="w-[18px] h-[18px]" strokeWidth={1.5} /> },
    { id: "event", label: "Acara", icon: <Calendar className="w-[18px] h-[18px]" strokeWidth={1.5} /> },
    { id: "gift", label: "Hadiah", icon: <Gift className="w-[18px] h-[18px]" strokeWidth={1.5} /> },
    { id: "rsvp", label: "Ucapan", icon: <MessageSquareText className="w-[18px] h-[18px]" strokeWidth={1.5} /> },
  ];

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ["home", "couple", "event", "gift", "rsvp"];
      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Navigasi undangan"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 bg-[#FFFDEE]/95 backdrop-blur-sm border-t border-[#562826]/12 px-2 py-2"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#562826] ${
                isActive
                  ? "bg-[#562826]/8 text-[#562826] font-medium"
                  : "text-[#7A4B49] hover:text-[#562826]"
              }`}
            >
              {item.icon}
              <span className="font-body text-[11px] mt-1 leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
