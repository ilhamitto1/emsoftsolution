import { campaign } from "@/data/campaign";
import { products } from "@/data/products";
import { solutions } from "@/data/solutions";

const adminCards = [
  { label: "Dashboard", value: "Sistem overview" },
  { label: "Məhsullar", value: `${products.length} modul` },
  { label: "Xidmətlər", value: `${solutions.length} istiqamət` },
  { label: "Kampaniya", value: campaign.badge },
  { label: "Sorğular", value: "Demo lead axını" },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="gradient-border rounded-[2.8rem] bg-[#0c0d10] p-8 sm:p-10">
          <p className="eyebrow">Admin Demo</p>
          <h1 className="display-title mt-6 text-5xl uppercase tracking-[-0.07em] text-white sm:text-7xl">
            EM SOFT idarəetmə paneli
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground-muted">
            Bu route gələcəkdə CMS, kampaniya idarəetməsi, məhsul dəyişiklikləri və
            lead management üçün genişlənə biləcək demo arxitektura kimi hazırlanıb.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {adminCards.map((card) => (
              <div
                key={card.label}
                className="rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                  {card.label}
                </p>
                <p className="mt-5 text-xl text-white">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
