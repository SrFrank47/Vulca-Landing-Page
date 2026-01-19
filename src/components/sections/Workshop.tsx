"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Clock3, Wrench, Shield } from "lucide-react";
import Button from "@/components/ui/Button";
import { anchorIds } from "@/lib/utils";

export default function Workshop() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".workshop-heading", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".workshop-card", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".workshop-item", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        delay: 0.1,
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
    <section id="taller" className="section" ref={sectionRef}>
      <div className="space-y-4 mb-6">
        <p className="workshop-heading text-xs sm:text-sm font-semibold uppercase tracking-wide text-amber-300">
          Nuestro Taller Físico
        </p>
        <h2 className="workshop-heading text-2xl sm:text-3xl md:text-4xl font-extrabold">
          Respaldo real para reparaciones mayores
        </h2>
        <p className="workshop-heading max-w-2xl text-base sm:text-lg text-zinc-300">
          Atención programada con garantía escrita y equipos profesionales.
        </p>
      </div>

      <div className="workshop-card grid gap-4 sm:gap-6 rounded-xl sm:rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4 sm:p-6 md:p-8 shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:grid-cols-2">
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="workshop-item flex items-start gap-3 rounded-lg border border-zinc-800/70 bg-zinc-950/60 p-3">
              <MapPin
                size={20}
                className="mt-0.5 text-emerald-300 flex-shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  Dirección exacta
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  Camino A San Miguel y Ocho Sur
                </p>
              </div>
            </div>

            <div className="workshop-item flex items-start gap-3 rounded-lg border border-zinc-800/70 bg-zinc-950/60 p-3">
              <Clock3
                size={20}
                className="mt-0.5 text-amber-300 flex-shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-white">Horarios</p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  Lunes a sábado, 09:00 a 19:00 hrs
                </p>
                <p className="text-xs text-zinc-500">Atención programada</p>
              </div>
            </div>

            <div className="workshop-item flex items-start gap-3 rounded-lg border border-zinc-800/70 bg-zinc-950/60 p-3">
              <Wrench size={20} className="mt-0.5 text-red-300 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Solo en taller
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  Alineación, balanceo avanzado, reparación estructural,
                  diagnósticos eléctricos y trabajos mayores.
                </p>
              </div>
            </div>

            <div className="workshop-item flex items-start gap-3 rounded-lg border border-zinc-800/70 bg-zinc-950/60 p-3">
              <Shield size={20} className="mt-0.5 text-sky-300 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Garantía y respaldo
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  Garantía escrita sobre todos los trabajos en taller y
                  seguimiento post-servicio.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              href="https://www.openstreetmap.org/?mlat=-35.447071&mlon=-71.620782#map=16/-35.447071/-71.620782"
              variant="secondary"
              size="md"
            >
              Ver en OpenStreetMap
            </Button>
            <Button href="tel:+56912345678" variant="ghost" size="md">
              Agendar visita
            </Button>
          </div>
        </div>

        <div className="relative h-[280px] sm:h-[320px] md:h-full min-h-[260px] overflow-hidden rounded-lg border border-zinc-800/80 bg-zinc-950">
          <iframe
            title="Ubicación taller VulcaExpress"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-71.630782%2C-35.457071%2C-71.610782%2C-35.437071&layer=mapnik&marker=-35.447071%2C-71.620782"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
