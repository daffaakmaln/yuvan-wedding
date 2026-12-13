import React from "react";

export function GununganMark({
  className = "w-10 h-14",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer Gunungan silhouette */}
      <path
        d="M40 4C34 18 22 30 15 48C10 61 11 76 18 86H62C69 76 70 61 65 48C58 30 46 18 40 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Inner arch */}
      <path
        d="M40 16C35 28 26 38 21 52C17 62 18 72 23 80H57C62 72 63 62 59 52C54 38 45 28 40 16Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      {/* Tree of life central stem & branches */}
      <path
        d="M40 24V76M40 42C34 40 30 36 28 32M40 42C46 40 50 36 52 32M40 54C32 52 27 48 24 44M40 54C48 52 53 48 56 44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Pendopo / gate base */}
      <path
        d="M28 80V66L40 60L52 66V80M36 80V71H44V80"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Pedestal & handle */}
      <path
        d="M24 86H56L52 92H28L24 86ZM40 92V112"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WayangDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-6 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[72px] bg-[#562826]/15" />
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#B89434]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
      </svg>
      <span className="h-px flex-1 max-w-[72px] bg-[#562826]/15" />
    </div>
  );
}
