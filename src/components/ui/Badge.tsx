import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "muted";

type BadgeProps = PropsWithChildren<{
  variant?: BadgeVariant;
  className?: string;
}>;

const styles: Record<BadgeVariant, string> = {
  default: "bg-zinc-800 text-zinc-200",
  success: "bg-emerald-600 text-white",
  warning: "bg-yellow-500 text-black",
  danger: "bg-red-600 text-white",
  muted: "bg-zinc-700 text-zinc-200",
};

export function Badge({
  variant = "default",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
