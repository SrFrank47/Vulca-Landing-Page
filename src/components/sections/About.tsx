"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, CheckCircle2, Wrench } from "lucide-react";

const perks = [
  {
    title: "Doble Garantía",
    desc: "Respaldo de unidad móvil más taller físico certificado.",
    icon: <ShieldCheck size={16} />,
  },
  {
    title: "Profesionales Certificados",
    desc: "Técnicos que saben exactamente cómo tratar tu vehículo.",
    icon: <CheckCircle2 size={16} />,
  },
  {
    title: "Equipos Reales",
    desc: "Gatos hidráulicos, llaves de impacto y compresores a bordo.",
    icon: <Wrench size={16} />,
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".about-perk", {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.05,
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
    <section className="section" ref={sectionRef}>
      <div className="about-card grid gap-4 sm:gap-6 overflow-hidden rounded-xl sm:rounded-2xl border border-zinc-800/80 bg-zinc-900/70 shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:grid-cols-2">
        <div className="p-4 sm:p-6 md:p-8">
          <p className="mb-2 text-xs sm:text-sm font-semibold uppercase tracking-wide text-amber-300">
            Más que una app
          </p>
          <h2 className="mb-3 text-xl sm:text-2xl md:text-3xl font-extrabold">
            Somos mecánicos reales.
          </h2>
          <p className="mb-4 sm:mb-5 text-sm sm:text-base text-zinc-300">
            Llegamos con taller móvil y respaldo físico. Sin improvisaciones: el
            mismo equipo que te atiende en ruta puede recibir tu auto en el
            taller para reparaciones mayores.
          </p>
          <div className="space-y-2 sm:space-y-3">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="about-perk flex items-start gap-3 rounded-lg border border-zinc-800/70 bg-zinc-950/60 px-3 py-2"
              >
                <div className="mt-1 inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-amber-400/15 text-amber-300 flex-shrink-0">
                  {perk.icon}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {perk.title}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-300">
                    {perk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-full min-h-[260px] overflow-hidden">
          <Image
            src="/images/Más que una app – Somos mecánicos reales.png"
            alt="Mecánico trabajando en taller"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
