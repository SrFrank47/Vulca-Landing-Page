import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}>;

export function Card({
  title,
  subtitle,
  icon,
  className,
  children,
}: CardProps) {
  return (
    <article
      className={cn(
        "rounded-lg border border-zinc-800 bg-zinc-900/60 p-4 text-zinc-200 shadow-sm",
        className,
      )}
    >
      {(title || icon) && (
        <header className="mb-2 flex items-center gap-3">
          {icon && (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-zinc-800">
              {icon}
            </span>
          )}
          {title && (
            <h3 className="text-base font-semibold text-white">{title}</h3>
          )}
        </header>
      )}
      {subtitle && <p className="mb-2 text-sm text-zinc-300">{subtitle}</p>}
      {children}
    </article>
  );
}

export default Card;
