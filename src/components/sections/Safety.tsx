"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { AlertTriangle } from "lucide-react";

export default function Safety() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".safety-pill", {
        opacity: 0,
        y: -10,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".safety-heading", {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".safety-card", {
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

  const cards = [
    {
      title: "Carretera Oscura",
      subtitle: "Riesgo de accidentes por baja visibilidad.",
      image: "/images/Carretera de noche.png",
    },
    {
      title: "Sin Herramientas",
      subtitle: "Gatos hidráulicos y palancas de impacto incluidos.",
      image: "/images/Sin herramientas.png",
    },
    {
      title: "Neumático Destrozado",
      subtitle: "Si el parche no sirve, llevamos repuesto o grúa.",
      image: "/images/Neumático destrozado.png",
    },
  ];

  return (
    <section className="section" ref={sectionRef}>
      <div className="safety-pill mb-3 inline-flex items-center gap-2 rounded-full bg-red-900/40 px-3 py-1 text-xs font-semibold text-red-200">
        <AlertTriangle size={14} /> Unidades listas — no muevas el auto,
        nosotros llegamos.
      </div>
      <h2 className="safety-heading mb-2 sm:mb-3 text-2xl sm:text-3xl font-display font-semibold">
        No arriesgues tu seguridad
      </h2>
      <p className="safety-heading mb-6 sm:mb-8 max-w-2xl text-sm sm:text-base text-zinc-300">
        Evita peligros innecesarios en carreteras oscuras o autopistas. No
        intentes cambiarlo si no tienes las herramientas o si el lugar es
        peligroso.
      </p>
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="safety-card group rounded-lg sm:rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-900/70 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Imagen */}
            <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-zinc-800">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
            </div>

            {/* Contenido */}
            <div className="p-4 sm:p-5">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {card.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
