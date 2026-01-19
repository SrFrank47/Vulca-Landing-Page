import Link from "next/link";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2 text-zinc-300">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-red-600 text-xs font-bold text-white">
              VE
            </span>
            <span className="text-sm">{site.name}</span>
            <span className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Todos los derechos reservados.
            </span>
          </div>
          <div className="text-xs text-zinc-400">
            <Link href="/privacidad" className="hover:text-white">
              Privacidad
            </Link>
            <span className="mx-2">·</span>
            <Link href="/terminos" className="hover:text-white">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
