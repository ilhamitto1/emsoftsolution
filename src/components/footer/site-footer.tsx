import Image from "next/image";
import Link from "next/link";

import { navigationItems } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-black/50 py-16">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                <Image
                  src="/emsoft-logo.png"
                  alt="EM SOFT SOLUTIONS loqosu"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="display-title text-5xl uppercase tracking-[-0.07em] text-white sm:text-7xl">
                  EM SOFT
                </p>
                <p className="display-title text-4xl uppercase tracking-[-0.07em] text-white/86 sm:text-6xl">
                  Solutions
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm text-foreground-muted hover:text-white"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">
                  {item.index}
                </span>
                <span className="ml-3">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/8 pt-6 text-sm text-foreground-muted">
          © 2026 EM SOFT SOLUTIONS. Bütün hüquqlar qorunur.
        </div>
      </div>
    </footer>
  );
}
