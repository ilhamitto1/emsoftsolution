"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionTitle } from "@/components/ui/section-title";
import { solutionFinderOptions, solutions } from "@/data/solutions";

export function SolutionsShowcase() {
  const [activeSolution, setActiveSolution] = useState<string>(solutions[0].id);
  const currentSolution = solutions.find((item) => item.id === activeSolution) ?? solutions[0];

  return (
    <section id="heller" className="py-24 lg:py-32">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Həllər"
          title="Avadanlıq satmırıq. Biznesi sistemləşdiririk."
          description="Fərqli istiqamətləri ayrıca xidmət kimi yox, bir-biri ilə işləyən arxitektura kimi qururuq."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="grid gap-4">
            {solutions.map((solution) => {
              const active = solution.id === activeSolution;
              return (
                <button
                  key={solution.id}
                  type="button"
                  onMouseEnter={() => setActiveSolution(solution.id)}
                  onFocus={() => setActiveSolution(solution.id)}
                  onClick={() => setActiveSolution(solution.id)}
                  className={`rounded-[2rem] border p-6 text-left transition-all ${
                    active
                      ? "border-accent/40 bg-accent/[0.09]"
                      : "border-white/8 bg-white/[0.03] hover:border-white/16 hover:bg-white/[0.05]"
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                    {solution.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-foreground-muted">
                    {solution.statement}
                  </p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentSolution.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="gradient-border relative overflow-hidden rounded-[2.5rem] bg-[#0c0d10] p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,25,32,0.18),transparent_26%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <span className="eyebrow">Modular Architecture</span>
                <h3 className="display-title mt-6 text-5xl tracking-[-0.07em] text-white">
                  {currentSolution.title}
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-8 text-foreground-muted">
                  {currentSolution.statement}
                </p>
                <div className="mt-8 grid gap-3">
                  {currentSolution.points.map((point) => (
                    <div
                      key={point}
                      className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-4 font-mono text-[11px] uppercase tracking-[0.26em] text-white/88"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative rounded-[2rem] border border-white/8 bg-black/30 p-6">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:54px_54px] opacity-35" />
                <div className="relative grid h-full place-items-center">
                  <div className="grid w-full gap-5">
                    {solutions.map((solution) => (
                      <div key={solution.id} className="relative flex items-center gap-5">
                        <div
                          className={`h-3 w-3 rounded-full ${
                            solution.id === currentSolution.id ? "bg-accent" : "bg-white/18"
                          }`}
                        />
                        <div
                          className={`h-px flex-1 ${
                            solution.id === currentSolution.id
                              ? "bg-gradient-to-r from-accent to-white/15"
                              : "bg-white/10"
                          }`}
                        />
                        <div
                          className={`rounded-full border px-4 py-2 text-sm ${
                            solution.id === currentSolution.id
                              ? "border-accent/30 bg-accent/[0.08] text-white"
                              : "border-white/10 bg-white/[0.03] text-foreground-muted"
                          }`}
                        >
                          {solution.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SolutionFinderSection() {
  const [activeFinder, setActiveFinder] = useState<string>(solutionFinderOptions[1].id);
  const currentFinder =
    solutionFinderOptions.find((item) => item.id === activeFinder) ?? solutionFinderOptions[0];

  return (
    <section id="finder" className="py-24 lg:py-32">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Interactive Finder"
          title="Biznesinizdə nəyi həll etmək istəyirsiniz?"
          description="Seçim etdikcə uyğun həll axını formalaşır. Bu hissə gələcəkdə lead funnel və ya konfiqurator kimi genişlənə bilər."
        />

        <div className="mt-14 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-wrap gap-3">
            {solutionFinderOptions.map((option) => {
              const active = option.id === currentFinder.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFinder(option.id)}
                  className={`rounded-full border px-5 py-3 text-sm transition-all ${
                    active
                      ? "border-accent/40 bg-accent/[0.08] text-white"
                      : "border-white/10 bg-white/[0.04] text-foreground-muted hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentFinder.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="gradient-border rounded-[2.4rem] bg-[#0c0d10] p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent">
              Seçilmiş ssenari
            </p>
            <h3 className="display-title mt-5 text-4xl tracking-[-0.06em] text-white">
              {currentFinder.label}
            </h3>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-foreground-muted">
              {currentFinder.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {currentFinder.flow.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/90">
                      {step}
                    </span>
                  </div>
                  {index < currentFinder.flow.length - 1 ? (
                    <div className="h-px w-8 bg-gradient-to-r from-accent to-white/8" />
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-10">
              <ButtonLink href="#elaqe">Sizin üçün uyğun həlli hazırlayaq</ButtonLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
