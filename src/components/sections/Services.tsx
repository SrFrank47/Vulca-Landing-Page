"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "@/components/ui/Card";
import { site } from "@/config/site";
import { anchorIds } from "@/lib/utils";
import { Wrench, Car, Battery, Home } from "lucide-react";

export default function Services() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".services-heading", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".services-card", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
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
    <section id={anchorIds.services} className="section" ref={sectionRef}>
      <p className="services-heading mb-2 text-xs sm:text-sm text-yellow-400">
        Soluciones integrales
      </p>
      <h2 className="services-heading mb-4 sm:mb-6 text-2xl sm:text-3xl">
        Nuestros Servicios en Terreno
      </h2>
      <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.services.map((s) => {
          const icons = {
            vulcanizacion: <Wrench size={18} />,
            "cambio-rueda": <Car size={18} />,
            "puente-bateria": <Battery size={18} />,
            "taller-fisico": <Home size={18} />,
          } as const;
          return (
            <Card
              key={s.id}
              title={s.name}
              subtitle={s.description}
              icon={icons[s.id as keyof typeof icons]}
              className="services-card h-full border-zinc-800/80 bg-zinc-900/70"
            />
          );
        })}
      </div>
    </section>
  );
}
