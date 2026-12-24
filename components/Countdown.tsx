"use client";

import React, { useState, useEffect } from "react";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2027-01-31T08:00:00+07:00").getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 max-w-[340px] mx-auto my-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-[#562826] border border-[#E9C763]/45 rounded-xl py-3.5 px-2 text-center shadow-[0_6px_16px_rgba(86,40,38,0.18)]"
        >
          <span className="block font-elegant text-3xl font-semibold text-[#E9C763] leading-none tabular-nums">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="font-body text-[11px] font-medium text-[#FFFDEE]/90 mt-2 block">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
