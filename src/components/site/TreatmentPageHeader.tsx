import { Link } from "@tanstack/react-router";

const nav = [
  { label: "A clínica", href: "/#clinica" },
  { label: "Serviços", href: "/#tratamentos" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "Localização", href: "/#contato" },
];

export function TreatmentPageHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link to="/" className="flex items-baseline gap-2 text-ink">
          <span className="font-display text-[1.35rem] font-medium leading-none tracking-[-0.01em]">
            NC
          </span>
          <span className="eyebrow hidden text-[0.55rem] text-gold sm:block">Odontologia</span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[0.82rem] tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-gold"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#agendar"
          className="rounded-lg border border-gold/40 bg-gold-wash px-5 py-2.5 text-[0.8rem] tracking-[0.01em] text-accent-foreground transition-all duration-400 hover:bg-gold-deep hover:text-primary-foreground"
        >
          Agendar consulta
        </a>
      </div>
    </header>
  );
}
