import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export function TreatmentFinalCta({
  title,
  text,
  ctaLabel = "Agendar minha avaliação",
  extra,
}: {
  title: string;
  text: string;
  ctaLabel?: string;
  extra?: ReactNode;
}) {
  return (
    <section id="agendar" className="relative overflow-hidden bg-lilac-wash py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 size-72 border border-lilac-soft/60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-[-6rem] size-96 border border-lilac-soft/50"
      />
      <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
        <Reveal>
          <p className="eyebrow text-lilac">Agendamento</p>
          <h2 className="mx-auto mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.12] tracking-tight md:text-[2.8rem]">
            {title}
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {text}
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://wa.me/5511917470620"
              target="_blank"
              rel="noreferrer"
              className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"
            >
              {ctaLabel}
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
            <Link
              to="/"
              className="border-b border-border pb-1 text-[0.82rem] tracking-wide text-muted-foreground transition-colors duration-300 hover:border-lilac hover:text-lilac"
            >
              Voltar ao início
            </Link>
          </div>
          {extra ? (
            <p className="mx-auto mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {extra}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
