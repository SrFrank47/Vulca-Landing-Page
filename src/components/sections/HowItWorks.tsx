"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { anchorIds } from "@/lib/utils";
import { PhoneCall, MapPin, CheckCircle2 } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Llámanos",
    desc: "Contáctanos por teléfono o WhatsApp. Operamos 24/7.",
    icon: <PhoneCall size={16} />,
  },
  {
    id: 2,
    title: "Envía Ubicación",
    desc: "Comparte tu ubicación con GPS, llegamos en minutos.",
    icon: <MapPin size={16} />,
  },
  {
    id: 3,
    title: "Problema Resuelto",
    desc: "Reparamos o cambiamos tu neumático en el lugar.",
    icon: <CheckCircle2 size={16} />,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".how-heading", {
        opacity: 0,
        y: 14,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".how-step", {
        opacity: 0,
        y: 26,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.12,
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
    <section id={anchorIds.howItWorks} className="section" ref={sectionRef}>
      <h2 className="how-heading mb-2 text-2xl sm:text-3xl">¿Cómo funciona?</h2>
      <p className="how-heading mb-4 sm:mb-6 text-sm sm:text-base text-zinc-300">
        Resolvemos tu emergencia en 3 simples pasos
      </p>
      <ol className="grid gap-3 sm:gap-4 md:grid-cols-3">
        {steps.map((s) => (
          <li
            key={s.id}
            className="how-step rounded-lg border border-zinc-800/70 bg-zinc-900/70 p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-sm font-bold text-zinc-200">
                {s.id}
              </span>
              <span className="inline-flex items-center gap-2 text-amber-300">
                {s.icon}
              </span>
            </div>
            <h3 className="mb-1 text-base font-semibold text-white">
              {s.title}
            </h3>
            <p className="text-sm text-zinc-300">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
