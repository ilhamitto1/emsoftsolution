"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { BusinessMachine } from "@/components/hero/business-machine";

const headlineWords = [
  { text: "BİZNESİNİZ", scale: "1", accent: false, offset: "" },
  { text: "ÜÇÜN", scale: "0.42", accent: false, offset: "ml-[0.12em] mt-1" },
  { text: "TEXNOLOGİYA.", scale: "0.72", accent: true, offset: "mt-2" },
  { text: "BİR SİSTEMDƏ.", scale: "0.58", accent: false, offset: "mt-3 text-white/80" },
];

const metrics = [
  { label: "Satış", value: "+24.8%", code: "DEMO" },
  { label: "Sistem", value: "Online", code: "LIVE" },
  { label: "Avadanlıq", value: "7/7", code: "SYNC" },
];

const tickerItems = [
  "POS → SERVER → PRINTER",
  "PHYSICAL → DIGITAL",
  "RESTORAN • MAĞAZA • MARKET",
  "1C • SATIŞ • ANBAR",
];

export function HeroSection() {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.55], [1, 0.15]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero-section relative min-h-[100svh] overflow-hidden pt-24 sm:pt-28"
    >
      <div className="hero-data-stream" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, col) => (
          <motion.div
            key={col}
            className="hero-data-column font-mono text-[10px] leading-5 text-white/[0.04]"
            animate={reduced ? undefined : { y: ["0%", "-50%"] }}
            transition={{
              duration: 18 + col * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {Array.from({ length: 24 }).map((__, row) => (
              <div key={row}>{col % 2 === 0 ? "01001101" : "SYS.ACTIVE"}</div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="section-shell relative z-10 flex min-h-[calc(100svh-6rem)] flex-col">
        <motion.div
          style={{ opacity: opacityFade }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-5"
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">
              01
            </span>
            <span className="eyebrow !text-[10px]">Business Control Center</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground-muted">
            <motion.span
              animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="inline-flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Sistem aktiv
            </motion.span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="hidden sm:inline">EM SOFT / AZ</span>
          </div>
        </motion.div>

        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6 xl:gap-10">
          <motion.div style={{ y: parallaxY }} className="relative z-20">
            <div className="hero-headline-grid">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={word.text}
                  initial={reduced ? false : { opacity: 0, y: 36, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.75,
                    delay: 0.12 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`display-title block font-semibold uppercase leading-[0.88] tracking-[-0.08em] ${word.offset} ${
                    word.accent ? "text-accent" : "text-white"
                  }`}
                  style={{ fontSize: `calc(clamp(3rem, 11vw, 7.5rem) * ${word.scale})` }}
                >
                  {word.text}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-8 max-w-md text-base leading-7 text-foreground-muted sm:max-w-lg sm:text-lg"
            >
              Fiziki avadanlıq və rəqəmsal idarəetməni bir ekosistem kimi birləşdiririk.
              Restoran, mağaza və satış nöqtələri üçün.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.55 }}
              className="mt-9 flex flex-wrap gap-3 sm:gap-4"
            >
              <ButtonLink href="#heller">Sistemə bax</ButtonLink>
              <ButtonLink href="#finder" variant="secondary">
                Həllimizi kəşf et
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className="group relative overflow-hidden rounded-[1.4rem] border border-white/8 bg-white/[0.03] px-4 py-4"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-foreground-muted">
                      {metric.label}
                    </p>
                    <span className="font-mono text-[8px] text-accent/70">{metric.code}</span>
                  </div>
                  <motion.p
                    animate={
                      reduced || i !== 0
                        ? undefined
                        : { opacity: [0.85, 1, 0.85] }
                    }
                    transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY }}
                    className="display-title mt-2 text-2xl text-white"
                  >
                    {metric.value}
                  </motion.p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="hero-machine-glow" aria-hidden="true" />
            <BusinessMachine />
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: opacityFade }}
          className="mt-10 border-t border-white/8 pt-6 pb-8 lg:mt-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="overflow-hidden">
              <motion.div
                animate={reduced ? undefined : { x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="flex w-max gap-10 font-mono text-[10px] uppercase tracking-[0.32em] text-white/35"
              >
                {[...tickerItems, ...tickerItems].map((item, i) => (
                  <span key={`${item}-${i}`} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            <a
              href="#sistemler"
              className="group inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground-muted hover:text-white"
            >
              <span>Scroll to discover</span>
              <span className="relative flex h-10 w-6 items-start justify-center overflow-hidden rounded-full border border-white/15">
                <motion.span
                  animate={reduced ? undefined : { y: [4, 18, 4] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="mt-1 h-2 w-0.5 rounded-full bg-accent"
                />
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute right-0 top-1/3 hidden h-px w-[38vw] bg-gradient-to-l from-accent/40 to-transparent xl:block"
        aria-hidden="true"
      />
    </section>
  );
}
