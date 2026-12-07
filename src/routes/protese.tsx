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

export const Route = createFileRoute("/protese")({
  head: () => ({
    meta: [
      { title: "Prótese Dentária em São Paulo | NC Odontologia" },
      { name: "description", content: "Prótese dentária com planejamento personalizado na NC Odontologia, Cidade Dutra — SP. Volte a sorrir com segurança e confiança." },
      { property: "og:title", content: "Prótese Dental | NC Odontologia" },
      { property: "og:description", content: "Recupere sua mastigação, sua autoestima e a liberdade de sorrir novamente." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Protese,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";

const signs = [
  ["Perda de dentes", "Um ou mais espaços vazios afetam a mordida, o sorriso e a autoestima no dia a dia."],
  ["Dificuldade para mastigar", "Comer com conforto e segurança se torna um desafio quando faltam dentes ou a prótese não encaixa bem."],
  ["Insegurança ao sorrir", "Evitar fotos, rir com a boca fechada ou cobrir o sorriso com a mão no dia a dia."],
  ["Alteração na fala", "A falta de dentes pode dificultar a pronúncia de algumas palavras e mudar a forma de falar."],
  ["Desconforto com prótese antiga", "Próteses antigas, soltas ou desgastadas podem causar dor, machucados e falta de estabilidade."],
  ["Necessidade de reabilitação oral", "Quando função, estética e saúde bucal precisam ser recuperadas de forma completa e planejada."],
];

const types = [
  ["Prótese Total", "Indicada para pacientes que perderam todos os dentes de uma arcada, devolvendo função e estética de forma completa."],
  ["Prótese Parcial Removível", "Indicada quando ainda existem alguns dentes naturais, aproveitando o que é possível preservar."],
  ["Prótese Fixa", "Indicada para reabilitar um ou mais dentes com mais estabilidade e sensação de dente natural."],
  ["Prótese sobre Implantes", "Opção com maior segurança e retenção em casos selecionados, unindo prótese e implante."],
];

const steps = [
  ["Avaliação inicial", "Você agenda pelo WhatsApp e vem conhecer a clínica. Analisamos seu caso com carinho e explicamos tudo."],
  ["Planejamento personalizado", "Definimos juntos qual tipo de prótese faz mais sentido para sua saúde bucal, sua rotina e seu orçamento."],
  ["Moldagem ou escaneamento", "Registramos com precisão a forma da sua boca, com conforto e sem pressa."],
  ["Confecção da prótese", "Sua prótese é desenvolvida com cuidado, respeitando as particularidades do seu sorriso."],
  ["Prova e ajustes", "Testamos o encaixe, a estética e o conforto, fazendo os ajustes necessários antes da entrega final."],
  ["Instalação e acompanhamento", "Você recebe orientações de uso e cuidado, e continuamos acompanhando sua adaptação de perto."],
];

const faq = [
  ["A colocação da prótese dói?", "O tratamento é planejado para ser confortável, e cada etapa é realizada com cuidado para reduzir desconfortos."],
  ["Quanto tempo leva o tratamento com prótese?", "O tempo varia conforme o tipo de prótese e a necessidade de cada paciente."],
  ["O resultado da prótese fica natural?", "Com planejamento adequado, é possível buscar um resultado harmônico, funcional e natural."],
  ["A prótese melhora a mastigação?", "O objetivo da prótese é melhorar a função mastigatória, respeitando cada caso."],
  ["Qualquer pessoa pode usar prótese?", "Depende da avaliação clínica, da quantidade de dentes presentes e das necessidades do paciente."],
];

const reviews = [
  ["Francisca Alves", "Fiz minha prótese na NC Odontologia e fiquei muito satisfeita com o resultado. Fui muito bem atendida desde a primeira consulta, sempre com muita atenção, carinho e paciência. A prótese ficou confortável, bonita e voltou a me dar segurança para sorrir e me alimentar. Agradeço ao Dr. Ygor e a toda a equipe pelo excelente trabalho. Recomendo de coração!"],
  ["Gediel Souza Pereira", "Clínica com excelentes profissionais, que explica o tratamento de forma clara, sendo honesto sobre a saúde bucal, é um sinal de competência e transparência, além de serem atenciosos, demonstrando preocupações genuínas com o seu conforto, fazendo você se sentir à vontade durante a consulta. Um ambiente acolhedor para cuidar do seu sorriso com tranquilidade."],
  ["Gabriel Kineipp", "O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito atencioso e focado no bem estar do paciente, entregando um resultado fantástico em todas as consultas. Com certeza ganharam mais um cliente. Super recomendo."],
  ["Jessica Rodrigues", "A melhor clínica! Com os melhores atendentes e principalmente dentistas excepcionais, não troco por nada."],
];

function Protese() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Signs />
        <Types />
        <Steps />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Dê o primeiro passo para voltar a sorrir com confiança."
          text="Agende uma avaliação e descubra qual tratamento protético faz mais sentido para o seu caso."
          ctaLabel="Agendar avaliação pelo WhatsApp"
          extra={
            <p className="mt-6 text-sm text-muted-foreground">
              Cidade Dutra, Zona Sul de São Paulo – próximo ao Terminal Grajaú · Seg–Sex: 09h–18h · Sáb: 09h–13h · (11) 9 1747-0620
            </p>
          }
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
          <p className="eyebrow text-lilac">Prótese Dental · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Volte a sorrir com segurança e confiança.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Recupere sua mastigação, sua autoestima e a liberdade de sorrir novamente com um tratamento planejado para você.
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

function Signs() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Sinais de alerta</p>
          <h2 className={h2}>Quando a prótese é indicada?</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A prótese dental pode ser indicada quando há perda de um ou mais dentes, dificuldade para mastigar, desconforto ao sorrir ou necessidade de reabilitar a função e a estética do sorriso.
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

function Types() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Tipos de prótese</p>
        <h2 className={h2}>Cada caso precisa de um planejamento personalizado.</h2>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {types.map(([name, text], i) => (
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

function Steps() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className={h2}>Um processo planejado para devolver conforto e segurança.</h2>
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
            alt="Antes e depois — prótese dentária"
            caseLabel="Prótese dentária"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-lilac">Resultados reais</p>
          <h2 className={h2}>A transformação com prótese</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Muitos pacientes chegam à NC Odontologia incomodados com a aparência e a função dos dentes, evitando sorrir ou se alimentar com liberdade. Com uma prótese bem planejada — e todo o cuidado da equipe — devolvemos conforto, naturalidade e autoestima.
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
          <h2 className={h2}>Dúvidas frequentes sobre Prótese Dental</h2>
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
