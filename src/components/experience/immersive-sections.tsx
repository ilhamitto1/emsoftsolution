"use client";

import { motion } from "framer-motion";

import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button-link";
import { campaign } from "@/data/campaign";

const trustCategories = [
  "Satış sistemləri",
  "Restoran axını",
  "Server infrastrukturu",
  "Proqram təminatı",
  "Biznes avadanlıqları",
];

export function StatementSection() {
  return (
    <section id="sistemler" className="py-24 lg:py-32">
      <div className="section-shell">
        <div className="rounded-[2.6rem] border border-white/8 bg-[#0b0d10] px-6 py-16 sm:px-10 lg:px-16">
          <p className="display-title text-center text-[clamp(3rem,10vw,8rem)] uppercase leading-[0.88] tracking-[-0.08em] text-white">
            Bir sistem.
            <span className="block text-accent">Bütöv biznes.</span>
          </p>
          <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-8 text-foreground-muted">
            Satışdan anbara, avadanlıqdan proqram təminatına qədər biznesinizin
            texnoloji ehtiyaclarını vahid ekosistemdə birləşdiririk.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RestaurantSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="section-shell grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="gradient-border rounded-[2.5rem] bg-[#0c0d10] p-8 sm:p-10">
          <SectionTitle
            eyebrow="Restoran Mode"
            title="Restoranınızın sistemi hazırdır?"
            description="POS, printer, monitor və sifariş axınını kassa ilə ritmik şəkildə bağlayan kompozisiya."
          />

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {["Sifariş", "Satış", "Kassa", "Çap", "İdarəetmə"].map((item, index, array) => (
              <div key={item} className="flex items-center gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/88">
                  {item}
                </div>
                {index < array.length - 1 ? (
                  <div className="h-px w-8 bg-gradient-to-r from-accent to-white/10" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <ButtonLink href="#elaqe">Restoran üçün həlli kəşf et</ButtonLink>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#0b0c0f] p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(215,25,32,0.2),transparent_30%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:52px_52px] opacity-35" />
          <div className="relative grid h-full gap-4 sm:grid-cols-2">
            {["POS", "Monitor", "Printer", "Kassa"].map((item, index) => (
              <motion.div
                key={item}
                animate={{ y: index % 2 === 0 ? [0, -8, 0] : [0, 8, 0] }}
                transition={{ duration: 4 + index, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                  {item}
                </p>
                <div className="mt-5 h-28 rounded-[1.6rem] border border-white/8 bg-black/35" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SoftwareSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="section-shell grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
        <div>
          <SectionTitle
            eyebrow="1C / Software"
            title="Biznesinizin rəqəmsal beyni."
            description="1C, məlumat, satış və anbar axını üçün hiss edilən, amma real backend tələb etməyən demo dashboard qatıdır."
          />
          <div className="mt-8 grid gap-3">
            {["1C", "Biznes idarəetməsi", "Məlumat", "Satış", "Anbar"].map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white/88"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="gradient-border rounded-[2.5rem] bg-[#0c0d10] p-6 sm:p-8">
          <div className="grid gap-4 lg:grid-cols-[0.45fr_0.55fr]">
            <div className="rounded-[1.8rem] border border-white/8 bg-black/40 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-foreground-muted">
                İdarəetmə modulları
              </p>
              <div className="mt-5 space-y-3">
                {["Əməliyyat axını", "Stok görünüşü", "Satış ritmi", "Əlaqəli cihazlar"].map(
                  (item) => (
                    <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3">
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-white/8 bg-black/30 p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {["Satış axını", "Anbar xətti", "Server statusu", "İnteqrasiya"].map((item, index) => (
                  <motion.div
                    key={item}
                    animate={{ opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 2.1 + index * 0.4, repeat: Number.POSITIVE_INFINITY }}
                    className="rounded-[1.4rem] border border-white/8 bg-white/[0.05] p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                      {item}
                    </p>
                    <div className="mt-4 h-20 rounded-[1rem] bg-[linear-gradient(180deg,rgba(215,25,32,0.12),rgba(255,255,255,0.03))]" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CampaignSection() {
  return (
    <section id="kampaniya" className="py-24 lg:py-32">
      <div className="section-shell">
        <div className="gradient-border overflow-hidden rounded-[2.8rem] bg-[#0c0d10] p-8 sm:p-10 lg:p-14">
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-end">
            <div>
              <span className="eyebrow">{campaign.badge}</span>
              <h2 className="display-title mt-5 text-5xl uppercase tracking-[-0.07em] text-white sm:text-6xl">
                Biznesiniz üçün
                <span className="block text-accent">növbəti səviyyə.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground-muted">
                {campaign.description}
              </p>
            </div>

            <div className="rounded-[2.2rem] border border-white/8 bg-black/35 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-foreground-muted">
                {campaign.label}
              </p>
              <p className="display-title mt-4 text-5xl tracking-[-0.06em] text-white sm:text-7xl">
                {campaign.highlight}
              </p>
              <p className="mt-5 max-w-xl text-base leading-7 text-foreground-muted">
                {campaign.title}
              </p>
              <div className="mt-8">
                <ButtonLink href="#elaqe">{campaign.cta}</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Trust Layer"
          title="Biznes texnologiyaya güvənəndə"
          description="Uydurma rəqəmlər əvəzinə işlədiyimiz texnoloji kateqoriyaları və sistem etibarlılığı hissini önə çıxarırıq."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {trustCategories.map((item) => (
              <div
                key={item}
                className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                  Kateqoriya
                </p>
                <p className="mt-4 text-2xl text-white">{item}</p>
              </div>
            ))}
          </div>

          <div className="gradient-border rounded-[2.4rem] bg-[#0c0d10] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {["Stabillik", "İnteqrasiya", "Nəzarət"].map((item, index) => (
                <motion.div
                  key={item}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.6 + index * 0.4, repeat: Number.POSITIVE_INFINITY }}
                  className="rounded-[1.6rem] border border-white/8 bg-black/35 p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/82">
                    {item}
                  </p>
                  <div className="mt-4 h-24 rounded-[1.2rem] bg-[linear-gradient(180deg,rgba(215,25,32,0.16),rgba(255,255,255,0.03))]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
