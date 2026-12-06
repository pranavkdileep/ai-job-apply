"use client";

import { useId } from "react";
import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DC95E" />
          <stop offset="100%" stopColor="#4f9d38" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${gradientId})`} />
      <rect x="12" y="22" width="30" height="22" rx="3" fill="#fff" opacity="0.96" />
      <path
        d="M12 25 L27 36 L42 25"
        fill="none"
        stroke="#4f9d38"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(34, 12) rotate(35)">
        <ellipse cx="8" cy="14" rx="5" ry="10" fill="#fff" />
        <path d="M8 2 L5 8 L11 8 Z" fill="#CDC56B" />
        <circle cx="8" cy="12" r="2.5" fill="#0E0E0E" />
        <circle cx="8" cy="11.5" r="1" fill="#fff" opacity="0.6" />
        <path d="M3 18 L1 24 L5 21 Z" fill="#D98C8C" />
        <path d="M13 18 L15 24 L11 21 Z" fill="#D98C8C" />
        <path d="M6 24 L8 30 L10 24" fill="#CDC56B" opacity="0.9" />
        <path d="M7 24 L8 28 L9 24" fill="#D98C8C" opacity="0.8" />
      </g>
    </svg>
  );
}

export function Brand({
  href = "/",
  compact = false,
  className = "",
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-2.5 rounded-pill ${className}`}
      aria-label="AI Job Apply home"
    >
      <LogoMark className={compact ? "h-8 w-8" : "h-9 w-9"} />
      <span
        className={`font-display leading-none text-ink ${
          compact ? "text-lg" : "text-xl"
        }`}
      >
        AI Job Apply
      </span>
    </Link>
  );
}
