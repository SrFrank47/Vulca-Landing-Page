"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "danger";

type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = PropsWithChildren<
  {
    href?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
  } & ComponentPropsWithoutRef<"button">
>;

const baseStyles =
  "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ring-offset-zinc-900 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-400",
  secondary:
    "bg-zinc-800 text-white hover:bg-zinc-700 focus-visible:ring-zinc-500",
  ghost:
    "bg-transparent text-white hover:bg-zinc-800/60 focus-visible:ring-zinc-500",
  whatsapp:
    "bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-400",
  danger:
    "bg-yellow-500 text-black hover:bg-yellow-400 focus-visible:ring-yellow-300",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-12 px-6 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  iconLeft,
  iconRight,
  ...props
}: ButtonProps) {
  const cls = cn(baseStyles, variants[variant], sizes[size], className);
  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        aria-label={typeof children === "string" ? children : undefined}
      >
        {iconLeft && <span className="mr-2">{iconLeft}</span>}
        <span>{children}</span>
        {iconRight && <span className="ml-2">{iconRight}</span>}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {iconLeft && <span className="mr-2">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="ml-2">{iconRight}</span>}
    </button>
  );
}

export default Button;
