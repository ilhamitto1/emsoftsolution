"use client";

import { CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  need: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  need: "",
};

export function ContactSection() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.name.trim()) nextErrors.name = "Ad daxil edin.";
    if (!values.company.trim()) nextErrors.company = "Şirkət adı daxil edin.";
    if (!values.phone.trim()) nextErrors.phone = "Telefon nömrəsi daxil edin.";
    if (!values.email.trim() || !/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = "Düzgün e-poçt daxil edin.";
    }
    if (!values.need.trim()) nextErrors.need = "Hansı həll lazım olduğunu yazın.";

    setErrors(nextErrors);
    setSubmitted(false);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setValues(initialState);
    }
  };

  return (
    <section id="elaqe" className="py-24 lg:py-32">
      <div className="section-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="eyebrow">Əlaqə</span>
          <h2 className="display-title mt-6 text-[clamp(3.2rem,7vw,7rem)] uppercase leading-[0.9] tracking-[-0.08em] text-white">
            Biznesinizi
            <span className="block text-accent">nəticəyə</span>
            <span className="block">çevirək.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-foreground-muted">
            Biznesinizin hansı mərhələdə olduğunu deyin. Demo təqdimat üçün uyğun
            sistem axınını bu struktur üzərindən qurmaq asan olacaq.
          </p>
        </div>

        <div className="gradient-border rounded-[2.5rem] bg-[#0c0d10] p-6 sm:p-8">
          <form onSubmit={onSubmit} noValidate className="grid gap-5">
            {[
              { key: "name", label: "Ad", type: "text" },
              { key: "company", label: "Şirkət", type: "text" },
              { key: "phone", label: "Telefon", type: "tel" },
              { key: "email", label: "E-poçt", type: "email" },
            ].map((field) => {
              const fieldKey = field.key as keyof FormState;
              return (
                <label key={field.key} className="grid gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-foreground-muted">
                    {field.label}
                  </span>
                  <input
                    type={field.type}
                    value={values[fieldKey]}
                    onChange={(event) =>
                      setValues((current) => ({ ...current, [fieldKey]: event.target.value }))
                    }
                    className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-white placeholder:text-foreground-muted/70"
                  />
                  {errors[fieldKey] ? (
                    <span className="text-sm text-accent">{errors[fieldKey]}</span>
                  ) : null}
                </label>
              );
            })}

            <label className="grid gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-foreground-muted">
                Sizə hansı həll lazımdır?
              </span>
              <textarea
                value={values.need}
                onChange={(event) =>
                  setValues((current) => ({ ...current, need: event.target.value }))
                }
                rows={5}
                className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-white placeholder:text-foreground-muted/70"
              />
              {errors.need ? <span className="text-sm text-accent">{errors.need}</span> : null}
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black hover:bg-zinc-200"
            >
              Həlli başlat
            </button>

            {submitted ? (
              <div className="flex items-center gap-3 rounded-[1.5rem] border border-accent/25 bg-accent/[0.08] px-4 py-4 text-white">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>Sorğunuz qəbul edildi.</span>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
