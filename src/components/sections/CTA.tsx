"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CallButton from "@/components/common/CallButton";

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".cta-card", {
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
      gsap.from(".cta-button", {
        opacity: 0,
        scale: 0.92,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" ref={sectionRef}>
      <div className="cta-card rounded-xl sm:rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 md:p-10 text-center shadow-lg">
        <h2 className="mb-2 text-xl sm:text-2xl md:text-3xl font-extrabold">
          ¿Pinchaste? No esperes la grúa.
        </h2>
        <p className="mb-4 sm:mb-6 text-sm sm:text-base text-zinc-300">
          Vuelve a la ruta en minutos con VulcaExpress.
        </p>
        <div className="flex items-center justify-center">
          <CallButton size="lg" className="cta-button" />
        </div>
      </div>
    </section>
  );
}
