import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Footer } from "@/components/site/Footer";
import { SectionShell } from "@/components/site/SectionShell";
import { TreatmentPageHeader } from "@/components/site/TreatmentPageHeader";
import { TreatmentFinalCta } from "@/components/site/TreatmentFinalCta";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/periodontia")({
  head: () => ({
    meta: [
      { title: "Periodontia em São Paulo | Tratamento de Gengiva — NC Odontologia" },
      { name: "description", content: "Tratamento de gengiva sangrando, inchada ou retraída com raspagem e manutenção periodontal na NC Odontologia, Cidade Dutra — SP." },
      { property: "og:title", content: "Periodontia | Sua gengiva também precisa de cuidados — NC Odontologia" },
      { property: "og:description", content: "Diagnóstico, tratamento e acompanhamento periodontal para preservar seus dentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Periodontia,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";

const signs = [
  ["Gengiva sangrando", "Sangramento ao escovar os dentes ou usar fio dental — mesmo que pareça leve, é um sinal de alerta."],
  ["Mau hálito persistente", "Quando o odor não melhora mesmo com boa higiene, pode indicar inflamação gengival."],
  ["Gengiva inchada", "Vermelhidão e inchaço são sinais comuns de inflamação nas fases iniciais."],
  ["Retração gengival", "Quando a gengiva parece \"diminuir\", expondo mais a raiz do dente."],
  ["Mobilidade dos dentes", "Dentes que parecem menos firmes podem indicar perda de suporte ósseo."],
  ["Sensibilidade gengival", "Desconforto ao mastigar ou ao contato com temperaturas pode ser um sinal inicial."],
];

const steps = [
  ["Avaliação clínica", "Conversa detalhada sobre seus sintomas e exame completo da saúde gengival."],
  ["Diagnóstico periodontal", "Identificação do estágio da doença e das áreas que precisam de atenção."],
  ["Limpeza e raspagem periodontal", "Remoção cuidadosa da placa e do tártaro abaixo da linha da gengiva."],
  ["Controle da inflamação", "Orientações e cuidados para reduzir o inchaço e o sangramento."],
  ["Reavaliação clínica", "Acompanhamento da resposta ao tratamento e ajustes se necessário."],
  ["Manutenção periodontal periódica", "Consultas regulares para preservar os resultados a longo prazo."],
];

const faq = [
  ["Gengiva sangrando é normal?", "Não. Sangramento ao escovar ou usar fio dental é um sinal de inflamação e merece avaliação, mesmo que pareça leve ou ocasional."],
  ["O tratamento periodontal dói?", "O procedimento é realizado com anestesia local quando necessário, e a maioria dos pacientes relata pouco ou nenhum desconforto durante e após a sessão."],
  ["Posso perder dentes por causa da doença periodontal?", "Sim, se não tratada, a doença periodontal pode comprometer o osso de sustentação e levar à perda dentária. Por isso o diagnóstico precoce é tão importante."],
  ["A doença periodontal tem cura?", "Ela pode ser controlada e estabilizada com tratamento adequado e manutenção contínua, prevenindo novas perdas e preservando sua saúde bucal."],
  ["Por que preciso fazer manutenção periódica?", "Porque a Periodontia é um tratamento contínuo — as consultas de manutenção evitam que a doença volte a progredir e preservam os resultados alcançados."],
  ["Com que frequência devo retornar?", "Varia de acordo com cada caso, mas geralmente as consultas de manutenção são recomendadas a cada 3 a 6 meses."],
];

const reviews = [
  ["Gabriel Kineipp", "O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito atencioso e focado no bem estar do paciente, entregando um resultado fantástico em todas as consultas. Com certeza ganharam mais um cliente. Super recomendo."],
  ["Gabriela Carlech", "A clínica é muito organizada e limpa, a Dra. Mayara é excelente."],
  ["Hugo Durães", "Atendimento excelente! Trabalho incrível! Parabéns."],
  ["Vanessa Sousa", "Clínica maravilhosa e excelente atendimento. Dra. Mayara uma profissional excepcional."],
];

function Periodontia() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Signs />
        <Steps />
        <Maintenance />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Cuide hoje da saúde da sua gengiva."
          text="Agende uma avaliação e descubra como um tratamento periodontal pode ajudar a preservar seus dentes e sua qualidade de vida."
          ctaLabel="Agendar avaliação pelo WhatsApp"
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
          <p className="eyebrow text-lilac">Periodontia · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Sua gengiva também precisa de cuidados.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Sangramento, inchaço, mau hálito e retração gengival podem ser sinais de doenças periodontais. Quanto antes o tratamento for iniciado, maiores são as chances de preservar seus dentes e sua saúde bucal.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a href="#agendar" className={btn}>
              Agendar avaliação
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
            <a href="#sinais" className="border-b border-border pb-1 text-[0.82rem] tracking-wide text-muted-foreground transition-colors duration-300 hover:border-lilac hover:text-lilac">
              Entenda os sinais da doença periodontal
            </a>
          </div>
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

function Signs() {
  return (
    <SectionShell id="sinais">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Quais sinais merecem atenção?</p>
          <h2 className={h2}>Fique atento aos sinais da doença periodontal</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Muitas doenças periodontais evoluem de forma silenciosa, sem dor no início. Reconhecer esses sinais cedo é o primeiro passo para preservar seus dentes.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {signs.map(([name, text], i) => (
          <Reveal key={name} delay={(i % 3) * 70} className={cell}>
            <span className="eyebrow text-muted-foreground">0{i + 1}</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

function Steps() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className={h2}>O passo a passo do seu tratamento</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Um processo cuidadoso, do diagnóstico ao acompanhamento contínuo.</p>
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

function Maintenance() {
  return (
    <SectionShell className="bg-offwhite">
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-lilac">Importância da manutenção</p>
          <h2 className={h2}>O tratamento não termina na primeira sessão</h2>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7" delay={80}>
          <div className="border border-lilac/40 bg-lilac-wash p-8 md:p-10">
            <p className="eyebrow text-lilac">Acompanhamento contínuo</p>
            <p className="mt-4 text-[1.15rem] font-medium tracking-tight text-ink">A Periodontia é um tratamento contínuo.</p>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Após a fase inicial, as consultas de manutenção são fundamentais para controlar a doença, preservar os resultados e reduzir o risco de novas perdas ósseas e dentárias. É esse acompanhamento periódico que garante a saúde da sua gengiva — e dos seus dentes — ao longo do tempo.
          </p>
        </Reveal>
      </div>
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
            alt="Antes e depois — raspagem periodontal"
            caseLabel="Raspagem periodontal"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-lilac">Resultados</p>
          <h2 className={h2}>Saúde e conforto recuperados</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Controlar a doença periodontal significa preservar saúde, conforto e qualidade de vida.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Muitos pacientes chegam à NC Odontologia com gengivas que sangram, incomodam ou retraem, sem saber que a saúde da gengiva é a base de um sorriso firme e duradouro. Com um tratamento periodontal bem conduzido — e todo o cuidado da equipe — devolvemos saúde, conforto e segurança.
          </p>
          <p className="mt-4 border-l border-lilac pl-5 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a tranquilidade de cuidar do sorriso desde a base — a gengiva.
          </p>
          <a href="https://wa.me/5511917470620" target="_blank" rel="noreferrer" className={`${btn} mt-10`}>
            Quero cuidar do meu sorriso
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
          <p className="eyebrow text-lilac">Dúvidas frequentes</p>
          <h2 className={h2}>Perguntas sobre a Periodontia</h2>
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
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">A confiança de quem escolheu a NC Odontologia para cuidar do sorriso.</p>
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
