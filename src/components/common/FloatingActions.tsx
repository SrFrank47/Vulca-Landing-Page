"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { whatsappHref } from "@/lib/utils";

function ScrollTopButton({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 18;
  const offset = circumference * (1 - progress / 100);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Volver arriba"
      className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800/80 text-white ring-2 ring-zinc-700 transition duration-300 hover:bg-zinc-700 hover:ring-amber-400/60 shadow-2xl shadow-black/40 backdrop-blur-sm"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 48 48"
        aria-hidden
      >
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="url(#grad)"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
          transform="rotate(-90 24 24)"
          className="transition-all duration-200"
        />
        <defs>
          <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>
      <span className="relative flex items-center justify-center z-10">
        <ArrowUp size={20} strokeWidth={2.5} />
      </span>
    </button>
  );
}

export default function FloatingActions() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      setProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 hidden md:flex flex-col items-end gap-3 sm:gap-4">
      {/* Label */}
      <div className="animate-fade-in rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 shadow-[0_6px_18px_rgba(16,185,129,0.25)] backdrop-blur-sm">
        Respuesta inmediata
      </div>

      {/* WhatsApp Button */}
      <div className="relative">
        <div className="absolute inset-0 animate-pulse rounded-full bg-emerald-500/30" />
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl shadow-emerald-600/50 ring-2 ring-emerald-400/50 transition duration-300 hover:bg-emerald-500 hover:ring-emerald-300/80 hover:scale-105 focus:outline-none"
        >
          <img
            src="/icons/Digital_Glyph_White.svg"
            alt="WhatsApp"
            width={26}
            height={26}
          />
        </a>
      </div>

      {/* Scroll to Top Button - only show after scrolling */}
      {progress > 5 && <ScrollTopButton progress={progress} />}
    </div>
  );
}
