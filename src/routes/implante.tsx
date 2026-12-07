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

export const Route = createFileRoute("/implante")({
  head: () => ({
    meta: [
      { title: "Implante Dentário em São Paulo | NC Odontologia" },
      { name: "description", content: "Implante dentário com planejamento personalizado na NC Odontologia, Cidade Dutra — SP. Recupere a segurança de sorrir e mastigar com uma solução fixa e duradoura." },
      { property: "og:title", content: "Implante Dental | NC Odontologia" },
      { property: "og:description", content: "Uma solução fixa e duradoura para quem perdeu um ou mais dentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Implante,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";

const signs = [
  ["Perda de um ou mais dentes", "Quando um espaço vazio na arcada afeta a mastigação, a fala e a autoestima."],
  ["Desconforto com prótese removível", "Para quem já usa prótese móvel e busca mais firmeza e naturalidade no dia a dia."],
  ["Dificuldade para mastigar", "Quando a ausência de dentes torna a alimentação mais difícil ou dolorosa."],
  ["Insegurança ao sorrir ou falar", "Quando o espaço vazio interfere na confiança de sorrir e se expressar livremente."],
  ["Desgaste ósseo pela ausência do dente", "O implante ajuda a preservar o osso da região, evitando alterações no rosto."],
  ["Busca por uma solução fixa e duradoura", "Para quem quer parar de remover e recolocar próteses todos os dias."],
];

const steps = [
  ["Avaliação e planejamento", "Exames de imagem e conversa detalhada para entender o melhor plano para o seu caso."],
  ["Instalação do implante", "Procedimento cirúrgico preciso, com anestesia local e foco no seu conforto."],
  ["Período de osseointegração", "O implante se une naturalmente ao osso ao longo de alguns meses."],
  ["Colocação do pilar", "Peça de conexão instalada para receber a futura coroa dental."],
  ["Confecção da coroa", "A coroa é feita sob medida para reproduzir a forma e cor do seu dente natural."],
  ["Instalação final e acompanhamento", "Ajustes finos e acompanhamento para garantir conforto e durabilidade."],
];

const eligible = [
  ["Perdeu um ou mais dentes", "O implante é indicado para repor desde um único dente até uma arcada completa."],
  ["Possui boa saúde bucal e geral", "Gengivas saudáveis e condições gerais favoráveis ao procedimento."],
  ["Tem osso suficiente na região", "Quando necessário, um enxerto ósseo pode preparar o local para o implante."],
  ["Busca uma solução definitiva", "Para quem quer parar de trocar ou remover próteses e ter estabilidade a longo prazo."],
];

const faq = [
  ["O procedimento de implante dói?", "O procedimento é realizado com anestesia local e a maioria dos pacientes relata pouco ou nenhum desconforto. No pós-operatório, um leve incômodo é normal e controlado com medicação simples."],
  ["Quanto tempo dura o tratamento completo?", "Varia de pessoa para pessoa, mas em geral leva de 3 a 6 meses entre a instalação do implante, a osseointegração e a colocação da coroa final."],
  ["O implante dentário é seguro?", "Sim. É um procedimento consolidado, realizado há décadas, com altíssimo índice de sucesso quando bem planejado e acompanhado."],
  ["Quais cuidados são necessários após a cirurgia?", "Higiene bucal cuidadosa, alimentação mais leve nos primeiros dias e retorno às consultas de acompanhamento indicadas pela equipe."],
  ["Qualquer pessoa pode fazer um implante?", "A maioria das pessoas com boa saúde bucal e geral pode. Uma avaliação individual é sempre o primeiro passo para confirmar."],
];

const reviews = [
  ["Gediel Souza Pereira", "Clínica com excelentes profissionais, que explica o tratamento de forma clara, sendo honesto sobre a saúde bucal, é um sinal de competência e transparência, além de serem atenciosos, demonstrando preocupações genuínas com o seu conforto, fazendo você se sentir à vontade durante a consulta. Um ambiente acolhedor para cuidar do seu sorriso com tranquilidade."],
  ["Gabriel Kineipp", "O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito atencioso e focado no bem estar do paciente, entregando um resultado fantástico em todas as consultas. Com certeza ganharam mais um cliente. Super recomendo."],
  ["Bianca Oliveira", "Melhor clínica! Sempre faço meus tratamentos aqui."],
  ["Hugo Durães", "Atendimento excelente! Trabalho incrível! Parabéns."],
];

function Implante() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Signs />
        <Steps />
        <Eligible />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Dê o primeiro passo para recuperar a segurança de sorrir e mastigar."
          text="Agende uma avaliação e descubra se o implante dental é a solução ideal para o seu caso."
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
          <p className="eyebrow text-lilac">Implante Dental · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Recupere a segurança de sorrir e mastigar com um Implante Dental.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Uma solução fixa e duradoura para quem perdeu um ou mais dentes — devolvendo naturalidade ao seu sorriso e conforto ao seu dia a dia.
          </p>
          <div className="mt-10">
            <a href="#agendar" className={btn}>
              Agendar minha avaliação
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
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
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Quando é indicado</p>
          <h2 className={h2}>Sinais de que o implante pode ser para você</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Alguns sinais indicam que o implante pode ser a melhor solução. Veja se você se identifica com algum deles.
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
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className={h2}>O passo a passo do tratamento</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Um processo cuidadoso, do planejamento ao acompanhamento pós-instalação.</p>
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

function Eligible() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Quem pode fazer</p>
          <h2 className={h2}>Quem mais se beneficia do implante</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Cada caso é diferente, mas estes são os perfis que mais se beneficiam do implante dental.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {eligible.map(([name, text], i) => (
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

function Results() {
  return (
    <SectionShell>
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <BeforeAfter
            image="/hero-poster.jpg?v=2"
            alt="Antes e depois — implante dentário"
            caseLabel="Implante dentário"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-lilac">Resultados Reais</p>
          <h2 className={h2}>Sorrisos transformados</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Cada tratamento realizado na NC Odontologia é planejado de forma individual, respeitando as necessidades de cada paciente. Este caso demonstra nosso compromisso com tratamentos seguros, planejamento cuidadoso e resultados que devolvem saúde, função e qualidade de vida.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Muitos pacientes chegam à NC Odontologia incomodados com a falta de um ou mais dentes, evitando sorrir ou mastigar com segurança. Com um implante bem planejado — e todo o cuidado da equipe — devolvemos função, naturalidade e autoestima.
          </p>
          <p className="mt-4 border-l border-lilac pl-5 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a confiança de voltar a sorrir e se alimentar sem preocupação.
          </p>
          <a href="https://wa.me/5511917470620" target="_blank" rel="noreferrer" className={`${btn} mt-10`}>
            Quero recuperar meu sorriso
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
          <h2 className={h2}>Dúvidas frequentes sobre Implante Dental</h2>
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
