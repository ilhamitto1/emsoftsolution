"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  const baseClassName =
    "group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold tracking-[0.18em] uppercase";
  const variantClassName =
    variant === "primary"
      ? "bg-white text-black hover:bg-zinc-200"
      : "border border-white/12 bg-white/4 text-white hover:border-white/24 hover:bg-white/8";

  return (
    <Link href={href} className={`${baseClassName} ${variantClassName}`}>
      <span>{children}</span>
      <motion.span
        animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
        transition={{
          duration: 1.8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <ArrowRight className="h-4 w-4" />
      </motion.span>
    </Link>
  );
}
