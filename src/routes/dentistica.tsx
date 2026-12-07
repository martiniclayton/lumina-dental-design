import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Footer } from "@/components/site/Footer";
import { SectionShell } from "@/components/site/SectionShell";
import { TreatmentPageHeader } from "@/components/site/TreatmentPageHeader";
import { TreatmentFinalCta } from "@/components/site/TreatmentFinalCta";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/dentistica")({
  head: () => ({
    meta: [
      { title: "Dentística em São Paulo | Clareamento e Facetas — NC Odontologia" },
      { name: "description", content: "Clareamento, restaurações estéticas e facetas em resina com planejamento personalizado na NC Odontologia, Cidade Dutra — SP." },
      { property: "og:title", content: "Dentística | Seu sorriso merece refletir quem você é — NC Odontologia" },
      { property: "og:description", content: "Saúde, função e estética para valorizar o seu sorriso com naturalidade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dentistica,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";

const concerns = [
  ["Dentes escurecidos ou manchados", "Alterações na cor do esmalte podem ser tratadas com clareamento ou restaurações estéticas."],
  ["Pequenas fraturas", "Lascas e fraturas leves podem comprometer a estética e a função do dente."],
  ["Restaurações antigas ou aparentes", "Restaurações escurecidas ou visíveis podem ser substituídas por opções mais estéticas."],
  ["Desgaste dental", "O desgaste ao longo do tempo pode alterar o formato e a proporção do sorriso."],
  ["Espaços entre os dentes", "Pequenos espaços podem ser fechados de forma conservadora e natural."],
  ["Formato irregular", "Diferenças no formato dos dentes podem ser suavizadas com planejamento cuidadoso."],
  ["Diferenças na proporção dos dentes", "Dentes desproporcionais entre si podem afetar a harmonia do sorriso."],
  ["Lesões de cárie", "Cáries tratadas a tempo preservam mais estrutura dental saudável."],
];

const treatments = [
  ["Clareamento Dental", "Ajuda a recuperar o brilho do sorriso de forma segura e planejada, respeitando as características e a sensibilidade de cada paciente."],
  ["Restaurações Estéticas", "Reconstrução de dentes afetados por cáries, fraturas ou restaurações antigas, buscando devolver função, resistência e aparência natural."],
  ["Facetas em Resina", "Indicadas para corrigir pequenos detalhes de formato, proporção, cor ou espaços entre os dentes, com planejamento individualizado e abordagem conservadora."],
  ["Reconstruções Dentárias", "Recuperação de dentes desgastados ou fraturados, preservando o máximo possível da estrutura dental."],
  ["Ajustes Estéticos do Sorriso", "Pequenas correções que podem melhorar a harmonia do sorriso sem modificar a identidade do paciente."],
];

const steps = [
  ["Avaliação", "Analisamos a saúde dos dentes, as necessidades do paciente e os detalhes que podem ser melhorados."],
  ["Planejamento", "Definimos o tratamento mais indicado, respeitando a estrutura dental, os objetivos do paciente e a naturalidade do sorriso."],
  ["Tratamento", "Realizamos os procedimentos com atenção aos detalhes, conforto e materiais adequados para cada situação."],
  ["Ajustes e acompanhamento", "Avaliamos o resultado, realizamos os ajustes necessários e orientamos sobre os cuidados para preservar o tratamento."],
];

const faq = [
  ["O clareamento enfraquece os dentes?", "Quando realizado com indicação e acompanhamento profissional, o clareamento não enfraquece os dentes. O tratamento deve ser planejado de acordo com a saúde bucal e a sensibilidade de cada paciente."],
  ["O clareamento causa sensibilidade?", "Algumas pessoas podem apresentar sensibilidade temporária. Durante a avaliação, o profissional analisa o caso e orienta os cuidados necessários para tornar o tratamento mais confortável."],
  ["Quanto tempo dura uma restauração em resina?", "A durabilidade depende de fatores como tamanho da restauração, hábitos do paciente, mordida, higiene bucal e acompanhamento periódico."],
  ["Facetas em resina desgastam os dentes?", "Isso depende de cada caso. Em muitas situações, é possível trabalhar de forma conservadora, com pouco ou nenhum desgaste. A indicação correta só pode ser feita após avaliação."],
  ["Todas as manchas saem com clareamento?", "Não. Algumas alterações de cor podem exigir outros tratamentos. Por isso, é importante identificar a causa antes de escolher o procedimento."],
  ["Como saber qual tratamento é indicado para mim?", "A indicação depende da saúde dos dentes, das características do sorriso e do resultado desejado. A avaliação permite definir a opção mais segura e adequada."],
];

const reviews = [
  ["Rafa", "Fiz clareamento de dente com a Dra. Mayara Lemos e o atendimento foi muito atencioso e explicativo, fiquei feliz com o resultado e saí de lá com mais autoestima. Também já havia feito restauração de dente e tudo ocorreu muito bem sem nenhuma complicação. Sem dúvidas uma excelente profissional."],
  ["Vanessa Sousa", "Clínica maravilhosa e excelente atendimento. Dra. Mayara uma profissional excepcional."],
  ["Gabriela Carlech", "A clínica é muito organizada e limpa, a Dra. Mayara é excelente."],
  ["Jessica Rodrigues", "A melhor clínica! Com os melhores atendentes e principalmente dentistas excepcionais, não troco por nada."],
];

function Dentistica() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Concerns />
        <Treatments />
        <Steps />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Vamos cuidar dos detalhes do seu sorriso?"
          text="Agende uma avaliação para entender quais tratamentos podem recuperar a saúde, a função e a harmonia do seu sorriso de forma personalizada."
          ctaLabel="Agendar minha avaliação"
        />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="border-b border-border bg-offwhite">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 pt-20 pb-24 md:grid-cols-12 md:items-center md:px-10 md:pt-24 md:pb-28">
        <div className="md:col-span-6">
          <p className="eyebrow text-lilac">Dentística · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Seu sorriso merece refletir quem você é.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            A Dentística une saúde, função e estética para recuperar dentes, corrigir pequenos detalhes e valorizar o sorriso com naturalidade e planejamento personalizado.
          </p>
          <div className="mt-10">
            <a href="#agendar" className={btn}>
              Agendar minha avaliação
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
          </div>
          <ul className="mt-10 hidden flex-wrap gap-x-6 gap-y-2 sm:flex">
            {["Mais de 18 anos de experiência", "Planejamento personalizado", "Atendimento humanizado"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-[0.8rem] text-muted-foreground">
                <Check className="size-3.5 text-lilac" strokeWidth={1.6} />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid max-w-md grid-cols-2 border-t border-border pt-8">
            <div>
              <p className="font-display text-[1.8rem] font-medium leading-none text-ink">18+</p>
              <p className="eyebrow mt-3 text-muted-foreground">Anos de experiência</p>
            </div>
            <div className="border-l border-border pl-8">
              <p className="font-display text-[1.8rem] font-medium leading-none text-ink">20 mil+</p>
              <p className="eyebrow mt-3 text-muted-foreground">Pacientes atendidos</p>
            </div>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="relative overflow-hidden">
            <img src={heroImg} alt="Clínica NC Odontologia clara e acolhedora" width={1920} height={1280} className="aspect-[4/5] w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-lilac/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Concerns() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Identifique-se</p>
          <h2 className={h2}>Existem detalhes no seu sorriso que incomodam você?</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Pequenas alterações na cor, no formato ou na estrutura dos dentes podem afetar a harmonia do sorriso e a confiança ao sorrir. A Dentística permite tratar essas situações de forma personalizada, buscando sempre preservar a estrutura dental e manter um resultado natural.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {concerns.map(([name, text], i) => (
          <Reveal key={name} delay={(i % 4) * 70} className={cell}>
            <span className="eyebrow text-muted-foreground">0{i + 1}</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

function Treatments() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Tratamentos</p>
        <h2 className={h2}>Os principais tratamentos da Dentística.</h2>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-6">
        {treatments.map(([name, text], i) => (
          <Reveal key={name} delay={i * 70} className={`${cell} ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <span className="eyebrow text-muted-foreground">0{i + 1}</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

function Steps() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className={h2}>Como funciona o tratamento?</h2>
      </Reveal>
      <ol className="mt-16 border-t border-border">
        {steps.map(([title, text], i) => (
          <Reveal key={title} as="li" delay={i * 70} className="group grid items-baseline gap-4 border-b border-border py-8 md:grid-cols-12 md:py-10">
            <span className="font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 group-hover:text-lilac md:col-span-2">0{i + 1}</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">{title}</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">{text}</p>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  );
}

function Results() {
  return (
    <SectionShell>
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <BeforeAfter
            image="/hero-poster.jpg?v=2"
            alt="Antes e depois — restauração de diastema"
            caseLabel="Restauração de diastema"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-lilac">Naturalidade</p>
          <h2 className={h2}>Resultados que respeitam a sua identidade.</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Um bom tratamento não deve transformar o paciente em outra pessoa. Deve valorizar suas características, corrigir aquilo que incomoda e manter o sorriso com aparência natural. Na NC Odontologia, cada detalhe é planejado de forma individual.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Muitos pacientes chegam à NC Odontologia incomodados com pequenos detalhes do sorriso — manchas, desgastes, espaços ou formatos que os deixam inseguros. Com a Dentística — e todo o cuidado da equipe — devolvemos harmonia, naturalidade e autoestima, respeitando o seu jeito.
          </p>
          <p className="mt-4 border-l border-lilac pl-5 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a confiança de se olhar no espelho e gostar do que vê.
          </p>
          <a href="https://wa.me/5511917470620" target="_blank" rel="noreferrer" className={`${btn} mt-10`}>
            Quero transformar meu sorriso
            <ArrowRight className="arrow size-4" strokeWidth={1.4} />
          </a>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Faq() {
  return (
    <SectionShell>
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow text-lilac">Perguntas frequentes</p>
          <h2 className={h2}>Dúvidas frequentes sobre Dentística</h2>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6" delay={80}>
          <Accordion type="single" collapsible className="border-t border-border">
            {faq.map(([q, a], i) => (
              <AccordionItem key={q} value={`item-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Reviews() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Pacientes felizes</p>
        <h2 className={h2}>O que dizem sobre nós</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Resultados reais de quem confiou na NC Odontologia para cuidar do sorriso.</p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map(([name, text], i) => (
          <Reveal key={name} delay={i * 70} className="bg-background p-8 md:p-10">
            <div className="flex gap-1 text-lilac">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="size-3.5 fill-current" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink">“{text}”</p>
            <p className="eyebrow mt-8 text-muted-foreground">{name}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
