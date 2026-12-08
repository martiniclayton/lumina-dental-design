import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import harmonizacaoImg from "@/assets/harmonizacao-hero.jpg";
import ortodontiaImg from "@/assets/ortodontia-hero.jpg";
import heroImg from "@/assets/hero.jpg";
import clinicImg from "@/assets/clinic.jpg";
import detailImg from "@/assets/detail.jpg";

type TreatmentCategory = "Estética" | "Odontologia";
type TreatmentFilter = "Todos" | TreatmentCategory;
type Treatment = {
  n: string;
  name: string;
  href: string;
  image: string;
  text: string;
  categories: TreatmentCategory[];
};

const treatmentFilters: TreatmentFilter[] = ["Todos", "Estética", "Odontologia"];

// Fotos reais da clínica. Harmonização e Ortodontia têm foto própria;
// as demais usam fotos reais do ambiente/atendimento da clínica, as mesmas
// já usadas como capa das páginas de tratamento. Não há foto ilustrativa aqui.
const treatments: Treatment[] = [
  {
    n: "01",
    name: "Harmonização Facial",
    href: "/harmonizacao-facial",
    image: harmonizacaoImg,
    text: "Procedimentos cuidadosamente planejados para realçar sua beleza natural, preservando suas características com segurança e resultados harmônicos.",
    categories: ["Estética"],
  },
  {
    n: "02",
    name: "Ortodontia",
    href: "/ortodontia",
    image: ortodontiaImg,
    text: "Conquiste o alinhamento ideal com tratamentos ortodônticos personalizados, discretos e eficazes para o seu perfil.",
    categories: ["Odontologia"],
  },
  {
    n: "03",
    name: "Dentística",
    href: "/dentistica",
    image: heroImg,
    text: "Transforme seu sorriso com tratamentos estéticos minimamente invasivos, planejados para resultados naturais e harmoniosos que valorizam quem você é.",
    categories: ["Estética"],
  },
  {
    n: "04",
    name: "Periodontia",
    href: "/periodontia",
    image: clinicImg,
    text: "A saúde do seu sorriso começa nas gengivas. Cuidamos das estruturas de suporte dos seus dentes para mantê-los saudáveis e estáveis.",
    categories: ["Odontologia"],
  },
  {
    n: "05",
    name: "Implante Dental",
    href: "/implante",
    image: detailImg,
    text: "Recupere a segurança de morder, falar e sorrir com implantes de alta precisão — função e estética como as de um dente natural.",
    categories: ["Odontologia"],
  },
  {
    n: "06",
    name: "Prótese Dental",
    href: "/protese",
    image: heroImg,
    text: "Devolver a função e a beleza do seu sorriso é possível com soluções protéticas planejadas para as suas necessidades.",
    categories: ["Odontologia"],
  },
];

export function Treatments() {
  const [activeCategory, setActiveCategory] = useState<TreatmentFilter>("Todos");
  const filteredTreatments =
    activeCategory === "Todos"
      ? treatments
      : treatments.filter((treatment) => treatment.categories.includes(activeCategory));

  return (
    <section id="tratamentos" className="bg-offwhite py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-gold">Especialidades</p>
            <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
              Nossos Tratamentos
            </h2>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={80}>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Do preventivo ao estético — cuidado completo para o seu sorriso. Filtre por área e
              toque em um tratamento para saber mais.
            </p>
          </Reveal>
        </div>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filtrar tratamentos por área">
          {treatmentFilters.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={
                  "rounded-full border px-5 py-2.5 text-[0.8rem] tracking-[0.01em] transition-colors duration-300 " +
                  (isActive
                    ? "border-ink bg-ink text-background"
                    : "border-border bg-transparent text-muted-foreground hover:border-gold hover:text-gold")
                }
              >
                {category}
              </button>
            );
          })}
        </div>
        <TreatmentsCarousel items={filteredTreatments} />
      </div>
    </section>
  );
}

function TreatmentsCarousel({ items }: { items: Treatment[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);

  const perView = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 1;
    return Math.max(1, Math.round(track.clientWidth / (card.offsetWidth + 1)));
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    setActive(0);
    const update = () => {
      const card = track.firstElementChild as HTMLElement | null;
      const count = Math.max(1, items.length - perView() + 1);
      setPages(count);
      if (!card) {
        setActive(0);
        return;
      }
      const step = card.offsetWidth + 1;
      setActive(Math.min(count - 1, Math.round(track.scrollLeft / step)));
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const target = Math.max(0, Math.min(pages - 1, index));
    track.scrollTo({ left: target * (card.offsetWidth + 1), behavior: "smooth" });
  };

  const arrow =
    "treatments-arrow absolute top-1/2 z-10 size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-ink shadow-soft backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold";

  return (
    <div className="relative mt-20" role="region" aria-roledescription="carrossel" aria-label="Tratamentos">
      <style>{`.treatments-arrow{display:none}.treatments-arrow:disabled{opacity:0;pointer-events:none}@media (min-width:768px){.treatments-arrow{display:flex}}`}</style>
      <button
        type="button"
        className={arrow + " -left-5"}
        onClick={() => goTo(active - 1)}
        disabled={active === 0}
        aria-label="Tratamento anterior"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className={arrow + " -right-5"}
        onClick={() => goTo(active + 1)}
        disabled={active >= pages - 1}
        aria-label="Próximo tratamento"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-px overflow-x-auto bg-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t, i) => {
          return (
            <article
              key={t.name}
              className="group flex w-[85%] shrink-0 snap-start flex-col bg-background transition-colors duration-500 hover:bg-gold-wash sm:w-[calc((100%-1px)/2)] lg:w-[calc((100%-2px)/3)]"
              aria-label={`${i + 1} de ${items.length}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  src={t.image}
                  alt={t.name}
                  width="960"
                  height="720"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <span className="eyebrow text-muted-foreground">{t.n}</span>
                <h3 className="mt-6 text-[1.2rem] font-medium leading-snug tracking-tight">
                  {t.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {t.text}
                </p>
                <Link
                  to={t.href}
                  className="eyebrow mt-8 self-start border-b border-gold/50 pb-1 text-ink transition-colors duration-300 hover:text-gold"
                >
                  Saiba mais
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className={
              "h-1.5 rounded-full transition-all duration-300 " +
              (i === active ? "w-8 bg-gold" : "w-1.5 bg-border hover:bg-gold/50")
            }
          />
        ))}
      </div>
    </div>
  );
}
