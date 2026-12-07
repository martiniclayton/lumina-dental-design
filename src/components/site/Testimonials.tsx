import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const small = [
  {
    name: "Gediel Souza Pereira",
    initials: "GS",
    text: "Clínica com excelentes profissionais, que explica o tratamento de forma clara, sendo honesto sobre a saúde bucal, é um sinal de competência e transparência, além de serem atenciosos, demonstrando preocupações genuínas com o seu conforto, fazendo você se sentir à vontade durante a consulta. Um ambiente acolhedor para cuidar do seu sorriso com tranquilidade.",
  },
  {
    name: "Raquel De Freitas Silva",
    initials: "RF",
    text: "Adorei fazer meu tratamento! Todos sempre muito atenciosos comigo e me senti segura durante todo o processo. Fiz ortodontia e harmonização facial, e fiquei muito feliz com os resultados. Tudo ficou muito natural, exatamente como eu esperava.",
  },
  {
    name: "Francisca Alves",
    initials: "FA",
    text: "Fiz minha prótese na NC Odontologia e fiquei muito satisfeita com o resultado. Fui muito bem atendida desde a primeira consulta, sempre com muita atenção, carinho e paciência. A prótese ficou confortável e me devolveu a segurança para sorrir. Recomendo de coração!",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-background py-28 md:py-36 ">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-lilac">Depoimentos de pacientes</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
            O que dizem sobre nós
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            A satisfação dos nossos pacientes é a nossa maior conquista.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <figure className="glass-panel h-full border border-border p-10 shadow-soft md:p-14">
              <Rating count={5} />
              <blockquote className="mt-8 font-display text-[1.3rem] font-normal leading-[1.45] tracking-tight text-ink md:text-[1.6rem]">
                “O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito
                atencioso e focado no bem estar do paciente, entregando um resultado fantástico em
                todas as consultas. Com certeza ganharam mais um cliente. Super recomendo.”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-lilac-wash text-[0.7rem] tracking-[0.12em] text-accent-foreground">
                  GK
                </span>
                <span>
                  <span className="block text-sm text-ink">Gabriel Kineipp</span>
                  <span className="eyebrow text-muted-foreground">Avaliação no Google</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-6 md:col-span-5">
            {small.map((t, i) => (
              <Reveal key={t.name} delay={100 + i * 100}>
                <figure className="h-full border border-border bg-offwhite p-8 transition-colors duration-500 hover:bg-background md:p-10">
                  <Rating count={5} />
                  <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm text-ink">{t.name}</span>
                      <span className="eyebrow text-muted-foreground">Avaliação no Google</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Rating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} de 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-lilac text-lilac" strokeWidth={0} />
      ))}
    </div>
  );
}
