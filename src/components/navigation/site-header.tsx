"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

import { navigationItems } from "@/data/navigation";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (value) => {
      setScrolled(value > 36);
    });
  }, [scrollY]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: 0,
          scale: scrolled ? 0.97 : 1,
        }}
        className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-5"
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border border-white/10 bg-black/50 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link href="#top" className="relative flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <Image
                src="/emsoft-logo.png"
                alt="EM SOFT SOLUTIONS loqosu"
                fill
                className="object-cover"
                sizes="40px"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="display-title text-sm font-semibold tracking-[0.28em] text-white">
                EM SOFT
              </p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-foreground-muted">
                Solutions
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className="group rounded-full border border-transparent px-4 py-3 text-sm text-foreground-muted hover:border-white/8 hover:bg-white/5 hover:text-white"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] text-accent">
                  {item.index}
                </span>
                <span className="ml-2 relative inline-block overflow-hidden">
                  {item.label}
                  <span className="absolute inset-x-0 bottom-0 h-px -translate-x-full bg-accent transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="#elaqe">Biznesinizi avtomatlaşdırın</ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Menyunu bağla" : "Menyunu aç"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(215,25,32,0.18),transparent_28%)]" />
            <div className="section-shell flex min-h-screen flex-col justify-between py-24">
              <div className="space-y-5">
                {navigationItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/8 py-5"
                  >
                    <span className="block font-mono text-xs tracking-[0.35em] text-accent">
                      {item.index}
                    </span>
                    <span className="display-title mt-2 block text-4xl tracking-[-0.06em] text-white">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="technical-frame rounded-[2rem] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-foreground-muted">
                  Business Control Center
                </p>
                <p className="mt-4 max-w-xs text-xl text-white">
                  Sistemə daxil olun və biznesiniz üçün uyğun həlli seçin.
                </p>
                <div className="mt-6">
                  <ButtonLink href="#elaqe">Həlli başlat</ButtonLink>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
