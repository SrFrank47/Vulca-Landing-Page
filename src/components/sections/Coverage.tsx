"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { anchorIds } from "@/lib/utils";
import { MapPin, Info } from "lucide-react";
import dynamic from "next/dynamic";

// Importación dinámica para evitar problemas con SSR
const CoverageMap = dynamic(() => import("./CoverageMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-zinc-900/50 rounded-lg flex items-center justify-center">
      <p className="text-zinc-500 text-sm">Cargando mapa...</p>
    </div>
  ),
});

// Coordenadas de Talca centro
const TALCA_CENTER: [number, number] = [-35.4264, -71.6554];
// Radio de cobertura en metros (aprox. 5km)
const COVERAGE_RADIUS = 5000;

export default function Coverage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".coverage-heading", {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".coverage-card", {
        opacity: 0,
        y: 26,
        duration: 0.75,
        ease: "power3.out",
        delay: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".coverage-map", {
        opacity: 0,
        scale: 0.98,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={anchorIds.coverage} className="section" ref={sectionRef}>
      <h2 className="coverage-heading mb-4 sm:mb-6 text-2xl sm:text-3xl font-display font-semibold">
        Zona de Cobertura
      </h2>
      <div className="coverage-card rounded-lg sm:rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-5 sm:p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Contenido textual */}
          <div className="flex flex-col justify-center">
            {/* Badge de estado */}
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Cobertura activa en Talca
            </div>

            {/* Descripción */}
            <p className="text-base sm:text-lg text-zinc-200 mb-4 leading-relaxed">
              Atendemos Talca urbano y sectores cercanos.
            </p>
            <p className="text-sm text-zinc-400 mb-5">
              La cobertura puede variar según disponibilidad operativa.
            </p>

            {/* Lista de zonas */}
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-emerald-400" />
                Áreas de servicio
              </h3>
              <ul className="text-sm text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">•</span>
                  <span>Talca centro y barrios urbanos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">•</span>
                  <span>Sectores periféricos cercanos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">•</span>
                  <span>Rutas urbanas dentro de la ciudad</span>
                </li>
              </ul>
            </div>

            {/* Nota legal */}
            <div className="flex items-start gap-2 rounded-lg bg-zinc-800/40 p-3 border border-zinc-700/50">
              <Info size={16} className="text-zinc-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-zinc-400 leading-relaxed">
                Cobertura sujeta a disponibilidad operativa. Contacta para
                confirmar disponibilidad en tu ubicación específica.
              </p>
            </div>
          </div>

          {/* Mapa */}
          <div className="coverage-map relative w-full h-[300px] sm:h-[350px] lg:h-full lg:min-h-[400px] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/60 shadow-lg">
            <CoverageMap center={TALCA_CENTER} radius={COVERAGE_RADIUS} />
          </div>
        </div>
      </div>
    </section>
  );
}
