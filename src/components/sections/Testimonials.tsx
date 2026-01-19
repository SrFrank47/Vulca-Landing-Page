"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { anchorIds } from "@/lib/utils";
import { Star } from "lucide-react";

type Testimonial = {
  name: string;
  text: string;
  initials: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Carlos Ramírez",
    text: "Excelente servicio. Quedé varado en Vespucio de noche y llegaron en 25 minutos. Muy profesionales, amables y rápidos. Los recomiendo 100%.",
    initials: "CR",
    rating: 5,
  },
  {
    name: "Andrea Pérez",
    text: "Gran atención. Pinché en la ruta y no sabía qué hacer. El técnico fue muy paciente y explicó todo. Perfecto servicio.",
    initials: "AP",
    rating: 5,
  },
  {
    name: "Jorge Rivas",
    text: "Rápido y confiable. Tuve un pinchazo en hora pico y llegaron enseguida. Precio justo y excelente trabajo. Muy recomendado.",
    initials: "JR",
    rating: 5,
  },
  {
    name: "Mariana López",
    text: "Fantástico. Mi auto quedó sin batería en un lugar peligroso. Llegaron rápido, fueron muy profesionales y seguros. Muchas gracias.",
    initials: "ML",
    rating: 5,
  },
  {
    name: "Roberto García",
    text: "Servicio de calidad. He usado VulcaExpress dos veces y ambas experiencias fueron excelentes. Técnicos capacitados y equipo de primera.",
    initials: "RG",
    rating: 5,
  },
  {
    name: "Catalina Muñoz",
    text: "Recomiendo ampliamente. Pasé por una emergencia vial y me sacaron del apuro sin problemas. Muy profesional toda la atención.",
    initials: "CM",
    rating: 5,
  },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);

  const duplicateTestimonials = [...testimonials, ...testimonials];

  useEffect(() => {
    if (!trackRef.current) return;

    const setupLoop = () => {
      const track = trackRef.current;
      if (!track) return;

      const halfWidth = track.scrollWidth / 2;
      const wrapX = gsap.utils.wrap(-halfWidth, 0);

      loopRef.current?.kill();
      loopRef.current = gsap.to(track, {
        x: -halfWidth,
        duration: Math.max(12, halfWidth / 80),
        ease: "none",
        repeat: -1,
        modifiers: {
          x: (x) => `${wrapX(parseFloat(x))}px`,
        },
      });
    };

    const handleResize = () => {
      loopRef.current?.kill();
      gsap.set(trackRef.current, { x: 0 });
      setupLoop();
    };

    setupLoop();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      loopRef.current?.kill();
    };
  }, []);

  const pause = () => loopRef.current?.pause();
  const resume = () => loopRef.current?.resume();

  return (
    <section
      id={anchorIds.testimonials}
      className="section"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Reseñas en Google</h2>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            Opiniones reales de nuestros clientes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-yellow-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            4.9 de 5
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg sm:rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-2 sm:p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <div
          ref={trackRef}
          className="flex gap-4 will-change-transform"
          style={{ width: "200%" }}
        >
          {duplicateTestimonials.map((t, idx) => (
            <article
              key={`${t.name}-${idx}`}
              className="min-w-[260px] shrink-0 basis-[45%] p-2 sm:min-w-[300px] sm:p-2.5 md:min-w-[360px]"
            >
              <div className="h-full rounded-lg border border-zinc-800/80 bg-gradient-to-br from-zinc-900/85 via-zinc-900/70 to-zinc-950/80 p-4 sm:p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="#fbbf24"
                      className="text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {t.text}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-[11px] font-bold text-zinc-900">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-200">
                      {t.name}
                    </p>
                    <p className="text-xs text-zinc-500">Hace poco</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>
    </section>
  );
}
