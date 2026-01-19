import Link from "next/link";
import { site } from "@/config/site";
import { anchorIds } from "@/lib/utils";
import CallButton from "@/components/common/CallButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          aria-label={site.name}
          className="flex items-center gap-2"
        >
          {/* Logo simple; si no hay archivo, mostramos texto */}
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-red-600 text-xs font-bold text-white">
            VE
          </span>
          <span className="text-sm font-semibold text-white">
            {site.name}
            <span className="ml-1 text-zinc-400">24/7</span>
          </span>
        </Link>
        <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
          <Link href={`#${anchorIds.services}`} className="hover:text-white">
            Servicios
          </Link>
          <Link href={`#${anchorIds.howItWorks}`} className="hover:text-white">
            Cómo Funciona
          </Link>
          <Link href={`#${anchorIds.coverage}`} className="hover:text-white">
            Cobertura
          </Link>
          <Link
            href={`#${anchorIds.testimonials}`}
            className="hover:text-white"
          >
            Opiniones
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <CallButton size="sm" label="Llamar al móvil" />
        </div>
      </div>
    </header>
  );
}
