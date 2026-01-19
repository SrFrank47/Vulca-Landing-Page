"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Badge from "@/components/ui/Badge";
import CallButton from "@/components/common/CallButton";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { Clock3, MapPin, ShieldAlert, Store } from "lucide-react";
import { site } from "@/config/site";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", {
        opacity: 0,
        y: -10,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      });
      gsap.from(".hero-headline", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
      });
      gsap.from(".hero-cta", {
        opacity: 0,
        y: 24,
        duration: 0.75,
        delay: 0.2,
        ease: "power3.out",
      });
      gsap.from(".hero-cards", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        delay: 0.25,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".hero-status", {
        opacity: 0,
        x: 30,
        duration: 0.85,
        delay: 0.25,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" ref={heroRef}>
      <div
        className="hero-shell"
        style={{
          // @ts-expect-error CSS var for background image
          "--hero-image": `url(${site.heroImage})`,
        }}
      >
        <div className="hero-content grid gap-6 p-4 sm:p-8 md:grid-cols-2 md:gap-8 md:p-12">
          <div className="max-w-xl">
            <div className="hero-badge flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wide text-amber-300">
              <Badge variant="danger">Unidades disponibles ahora</Badge>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-emerald-200">
                <ShieldAlert size={14} /> Técnicos de confianza
              </span>
            </div>
            <h1 className="hero-headline mb-3 mt-3 text-2xl sm:text-3xl md:text-4xl leading-[1.05] drop-shadow">
              Vulcanización Móvil <span className="text-red-500">24/7</span> en
              Talca
            </h1>
            <p className="hero-headline mb-2 text-base sm:text-lg text-zinc-200 drop-shadow font-medium">
              Vamos donde tu auto se quedó. Asistencia en ruta rápida y segura.
            </p>
            <p className="hero-headline mb-6 text-sm sm:text-base text-zinc-300/90 drop-shadow">
              Respaldo de taller físico para reparaciones complejas.
            </p>
            <div className="hero-cta flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <CallButton
                size="lg"
                className="h-14 sm:h-14 px-3 sm:px-6 text-base sm:text-lg font-semibold w-full sm:w-auto text-sm sm:text-base"
                label="Llamar"
              />
              <WhatsAppButton
                size="lg"
                className="h-14 sm:h-14 px-4 sm:px-6 text-base sm:text-lg font-semibold w-full sm:w-auto"
              />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="hero-cards rounded-lg sm:rounded-xl border border-amber-500/40 bg-black/60 p-3 sm:p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-amber-300">
                  <Clock3 size={16} />
                  <p className="text-xs uppercase tracking-wide leading-tight">
                    Tiempo estimado
                  </p>
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-bold">
                  25 - 35 min
                </p>
              </div>
              <div className="hero-cards rounded-lg sm:rounded-xl border border-emerald-500/30 bg-black/60 p-3 sm:p-4 backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Store size={16} />
                    <p className="text-xs uppercase tracking-wide leading-tight">
                      Taller físico
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-base font-semibold">Talca centro</p>
                <a
                  href="#taller"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  <MapPin size={12} />
                  Mostrar en el mapa
                </a>
              </div>
            </div>
          </div>
          <div className="hero-status relative hidden min-h-[320px] md:block">
            <div className="absolute inset-0 rounded-xl md:rounded-2xl border border-white/10 bg-black/40 backdrop-blur p-4 md:p-6 shadow-2xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-300 text-black">
                  <Clock3 size={22} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-zinc-300">
                    Tiempo estimado de llegada
                  </p>
                  <p className="text-2xl font-bold text-white">25 - 35 min</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-zinc-300">
                    Cobertura actual
                  </p>
                  <p className="text-lg font-semibold text-white">
                    Talca urbano
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
