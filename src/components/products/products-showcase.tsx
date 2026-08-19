"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { SectionTitle } from "@/components/ui/section-title";
import { products } from "@/data/products";

export function ProductsShowcase() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const translateX = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);

  return (
    <section id="avadanliq" className="py-24 lg:py-32">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Avadanlıq Experience"
          title="Fiziki cihazları vahid iş axınına çeviririk."
          description="Adi məhsul kataloqu əvəzinə hər avadanlığı sistemin işləyən hissəsi kimi təqdim edirik."
        />
      </div>

      <div ref={targetRef} className="relative mt-14 hidden h-[320vh] lg:block">
        <div className="sticky top-24 overflow-hidden">
          <motion.div style={{ x: translateX }} className="flex gap-6 pl-[max(2rem,calc((100vw-1400px)/2+1rem))]">
            {products.map((product, index) => (
              <article
                key={product.id}
                className="gradient-border relative flex h-[72vh] w-[78vw] max-w-[980px] shrink-0 overflow-hidden rounded-[2.5rem] bg-[#0c0d10] p-8"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,25,32,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
                <div className="relative grid h-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
                        {product.index}
                      </p>
                      <h3 className="display-title mt-5 text-6xl uppercase tracking-[-0.07em] text-white">
                        {product.title}
                      </h3>
                      <p className="mt-6 max-w-lg text-lg leading-8 text-foreground-muted">
                        {product.description}
                      </p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      {product.specs.map((spec) => (
                        <div
                          key={spec}
                          className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-4"
                        >
                          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/82">
                            {spec}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center rounded-[2rem] border border-white/8 bg-black/30">
                    <div className="absolute inset-5 rounded-[1.7rem] border border-white/6" />
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
                    <motion.div
                      animate={{ rotate: [0, 6, 0, -6, 0], scale: [1, 1.02, 1] }}
                      transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                      className={`relative ${
                        index % 3 === 0
                          ? "h-72 w-72 rounded-[2rem]"
                          : index % 3 === 1
                            ? "h-60 w-80 rounded-[2.4rem]"
                            : "h-64 w-64 rounded-[50%]"
                      } border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.03))] shadow-[0_0_60px_rgba(215,25,32,0.12)]`}
                    >
                      <div className="absolute inset-5 rounded-[inherit] border border-accent/20" />
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/70">
                          Blueprint
                        </span>
                        <span className="h-2 w-2 rounded-full bg-accent" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="section-shell mt-10 grid gap-5 lg:hidden">
        {products.map((product) => (
          <article
            key={product.id}
            className="gradient-border overflow-hidden rounded-[2rem] bg-[#0c0d10] p-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {product.index}
            </p>
            <h3 className="display-title mt-4 text-4xl uppercase tracking-[-0.06em] text-white">
              {product.title}
            </h3>
            <p className="mt-4 text-base leading-7 text-foreground-muted">
              {product.description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {product.specs.map((spec) => (
                <div key={spec} className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] px-4 py-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
                    {spec}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
