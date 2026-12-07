import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Avaliação e escuta",
    text: "Na primeira consulta, dedicamos tempo para entender sua história, suas expectativas e a sua necessidade.",
  },
  {
    title: "Plano personalizado",
    text: "Construímos um plano de tratamento pensado para você, com cada etapa explicada com clareza.",
  },
  {
    title: "Tratamento e acompanhamento",
    text: "Tratamento com tecnologia e conforto, do início à conclusão, com acompanhamento em cada etapa.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-lilac-wash py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-lilac">Como funciona</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
            Do primeiro contato ao sorriso concluído
          </h2>
        </Reveal>

        <ol className="mt-16 border-t border-border">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              as="li"
              delay={i * 70}
              className="group grid items-baseline gap-4 border-b border-border py-8 md:grid-cols-12 md:py-10"
            >
              <span className="font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 group-hover:text-lilac md:col-span-2">
                0{i + 1}
              </span>
              <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">
                {s.title}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
