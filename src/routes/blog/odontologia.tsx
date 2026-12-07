import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import ortodontiaImg from "@/assets/ortodontia-hero.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Footer } from "@/components/site/Footer";
import { SectionShell } from "@/components/site/SectionShell";
import { TreatmentPageHeader } from "@/components/site/TreatmentPageHeader";
import { TreatmentFinalCta } from "@/components/site/TreatmentFinalCta";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/blog/odontologia")({
  head: () => ({
    meta: [
      { title: "Odontologia em São Paulo | NC Odontologia" },
      { name: "description", content: "Ortodontia, periodontia, implante e prótese com planejamento personalizado na NC Odontologia, Cidade Dutra — SP. Do preventivo ao estético." },
      { property: "og:title", content: "Odontologia | NC Odontologia" },
      { property: "og:description", content: "Cuidado completo para a saúde do seu sorriso: prevenção, ortodontia, implante e prótese." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogOdontologia,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-gold-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";
const cardLink = "eyebrow mt-8 inline-block border-b border-gold/50 pb-1 text-ink transition-colors duration-300 hover:text-gold";

const appliances = [
  ["Aparelho Fixo Metálico", "Mais popular", "Indicado para correções de qualquer complexidade, do mais simples ao mais desafiador. Alta eficiência, ampla experiência da equipe e o melhor custo-benefício."],
  ["Aparelho Fixo Estético", "Mais discreto", "Indicado para quem precisa de correção, mas quer discrição no dia a dia. Bráquetes transparentes, mesma eficiência do metálico, com visual muito mais discreto."],
  ["Aparelho Removível", "Uso pontual", "Indicado em fases específicas do tratamento, muitas vezes em crianças e adolescentes, ou em correções pontuais. Pode ser retirado para comer e higienizar."],
  ["Alinhadores Transparentes", "Máximo conforto", "Indicado para quem busca o máximo de discrição e praticidade. Praticamente invisíveis, removíveis e muito confortáveis no uso diário."],
];

const implantSteps = [
  ["Avaliação e planejamento", "Exames de imagem e conversa detalhada para entender o melhor plano para o seu caso."],
  ["Instalação do implante", "Procedimento cirúrgico preciso, com anestesia local e foco no seu conforto."],
  ["Período de osseointegração", "O implante se une naturalmente ao osso ao longo de alguns meses."],
  ["Colocação do pilar", "Peça de conexão instalada para receber a futura coroa dental."],
  ["Confecção da coroa", "A coroa é feita sob medida para reproduzir a forma e cor do seu dente natural."],
  ["Instalação final e acompanhamento", "Ajustes finos e acompanhamento para garantir conforto e durabilidade."],
];

const prosthesisTypes = [
  ["Prótese Total", "Indicada para pacientes que perderam todos os dentes de uma arcada, devolvendo função e estética de forma completa."],
  ["Prótese Parcial Removível", "Indicada quando ainda existem alguns dentes naturais, aproveitando o que é possível preservar."],
  ["Prótese Fixa", "Indicada para reabilitar um ou mais dentes com mais estabilidade e sensação de dente natural."],
  ["Prótese sobre Implantes", "Opção com maior segurança e retenção em casos selecionados, unindo prótese e implante."],
];

const faq = [
  ["O aparelho dói?", "Nos primeiros dias após a instalação ou os ajustes mensais, é comum sentir uma leve pressão nos dentes. É sinal de que o aparelho está funcionando, e passa rápido."],
  ["Adulto pode usar aparelho?", "Sim! Não existe idade limite para alinhar os dentes e corrigir a mordida. Grande parte dos nossos pacientes começa o tratamento já na vida adulta."],
  ["Gengiva sangrando é normal?", "Não. Sangramento ao escovar ou usar fio dental é um sinal de inflamação e merece avaliação, mesmo que pareça leve ou ocasional."],
  ["O implante dentário é seguro?", "Sim. É um procedimento consolidado, realizado há décadas, com altíssimo índice de sucesso quando bem planejado e acompanhado."],
  ["Quanto tempo dura o tratamento completo?", "Varia de pessoa para pessoa, mas em geral leva de 3 a 6 meses entre a instalação do implante, a osseointegração e a colocação da coroa final."],
  ["A doença periodontal tem cura?", "Ela pode ser controlada e estabilizada com tratamento adequado e manutenção contínua, prevenindo novas perdas e preservando sua saúde bucal."],
];

const reviews = [
  ["Gabriel Kineipp", "O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito atencioso e focado no bem estar do paciente, entregando um resultado fantástico em todas as consultas. Com certeza ganharam mais um cliente. Super recomendo."],
  ["Gediel Souza Pereira", "Clínica com excelentes profissionais, que explica o tratamento de forma clara, sendo honesto sobre a saúde bucal, é um sinal de competência e transparência, além de serem atenciosos, demonstrando preocupações genuínas com o seu conforto, fazendo você se sentir à vontade durante a consulta. Um ambiente acolhedor para cuidar do seu sorriso com tranquilidade."],
  ["Francisca Alves", "Fiz minha prótese na NC Odontologia e fiquei muito satisfeita com o resultado. Fui muito bem atendida desde a primeira consulta, sempre com muita atenção, carinho e paciência. A prótese ficou confortável e me devolveu a segurança para sorrir. Recomendo de coração!"],
  ["Bianca Oliveira", "Melhor clínica! Sempre faço meus tratamentos aqui."],
];

function BlogOdontologia() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Hub />
        <Ortodontia />
        <ImplanteProtese />
        <Periodontia />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Vamos conversar sobre o seu sorriso?"
          text="Nossa equipe está pronta para entender sua necessidade e indicar o tratamento mais adequado para você."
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
          <p className="eyebrow text-gold">Blog · Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Do preventivo ao estético: cuidado completo para o seu sorriso.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Ortodontia, periodontia, implante dental e prótese dental — tratamentos planejados de
            forma individual, com cada etapa explicada com clareza, para a saúde, a função e a
            harmonia do seu sorriso.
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
            <div aria-hidden className="absolute inset-0 bg-gold/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Hub() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-gold">Odontologia na NC Odontologia</p>
          <h2 className={h2}>O que a clínica oferece em odontologia</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Cuidar do alinhamento não é sobre estética. É sobre saúde bucal — e sobre viver sem se
            preocupar com o próprio sorriso.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className={cell}>
          <span className="eyebrow text-muted-foreground">01</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Ortodontia</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Aparelho fixo metálico, fixo estético, removível e alinhadores transparentes — o
            tratamento certo para o seu caso, planejado de forma individual.
          </p>
          <Link to="/ortodontia" className={cardLink}>
            Ver ortodontia
          </Link>
        </Reveal>
        <Reveal delay={70} className={cell}>
          <span className="eyebrow text-muted-foreground">02</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Periodontia</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Diagnóstico e tratamento da doença periodontal, com manutenção periódica para preservar
            os resultados e a saúde da sua gengiva.
          </p>
          <Link to="/periodontia" className={cardLink}>
            Ver periodontia
          </Link>
        </Reveal>
        <Reveal delay={140} className={cell}>
          <span className="eyebrow text-muted-foreground">03</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Implante Dental</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Uma solução fixa e duradoura para quem perdeu um ou mais dentes — devolvendo
            naturalidade ao seu sorriso e conforto ao seu dia a dia.
          </p>
          <Link to="/implante" className={cardLink}>
            Ver implante
          </Link>
        </Reveal>
        <Reveal delay={210} className={cell}>
          <span className="eyebrow text-muted-foreground">04</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Prótese Dental</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Recupere sua mastigação, sua autoestima e a liberdade de sorrir novamente com um
            tratamento planejado para você.
          </p>
          <Link to="/protese" className={cardLink}>
            Ver prótese
          </Link>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Ortodontia() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-gold">Ortodontia</p>
        <h2 className={h2}>Qual aparelho faz sentido para você?</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Cada tratamento ortodôntico é planejado para melhorar a saúde bucal, a função da mordida
          e a harmonia do sorriso, respeitando as necessidades e os objetivos de cada paciente.
        </p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {appliances.map(([name, tag, text], i) => (
          <Reveal key={name} delay={(i % 4) * 70} className={cell}>
            <span className="eyebrow text-muted-foreground">{tag}</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <Link to="/ortodontia" className={cardLink}>
          Ver todos os detalhes da ortodontia
        </Link>
      </Reveal>
    </SectionShell>
  );
}

function ImplanteProtese() {
  return (
    <SectionShell>
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow text-gold">Implante dental</p>
            <h2 className={h2}>O passo a passo do tratamento</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Um processo cuidadoso, do planejamento ao acompanhamento pós-instalação.
            </p>
          </Reveal>
          <ol className="mt-12 border-t border-border">
            {implantSteps.map(([title, text], i) => (
              <Reveal key={title} as="li" delay={i * 70} className="group grid items-baseline gap-4 border-b border-border py-6">
                <span className="font-display text-[1.4rem] font-medium leading-none text-gold-soft transition-colors duration-500 group-hover:text-gold">0{i + 1}</span>
                <p className="text-[1.05rem] font-medium tracking-tight text-ink">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10">
            <Link to="/implante" className={cardLink}>
              Ver todos os detalhes do implante
            </Link>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <p className="eyebrow text-gold">Prótese dental</p>
            <h2 className={h2}>Cada caso precisa de um planejamento personalizado.</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              A prótese dental pode ser indicada quando há perda de um ou mais dentes, dificuldade
              para mastigar, desconforto ao sorrir ou necessidade de reabilitar a função e a
              estética do sorriso.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
            {prosthesisTypes.map(([name, text], i) => (
              <Reveal key={name} delay={(i % 2) * 70} className={cell}>
                <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link to="/protese" className={cardLink}>
              Ver todos os detalhes da prótese
            </Link>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}

function Periodontia() {
  return (
    <SectionShell className="bg-offwhite">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-gold">Periodontia</p>
          <h2 className={h2}>Saúde da gengiva é saúde do sorriso</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A doença periodontal pode ser controlada e estabilizada com tratamento adequado e
            manutenção contínua, prevenindo novas perdas e preservando sua saúde bucal. As consultas
            de manutenção são geralmente recomendadas a cada 3 a 6 meses.
          </p>
        </Reveal>
      </div>
      <Reveal className="mt-12">
        <Link to="/periodontia" className={cardLink}>
          Ver todos os detalhes da periodontia
        </Link>
      </Reveal>
    </SectionShell>
  );
}

function Results() {
  return (
    <SectionShell>
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <BeforeAfter
            image={ortodontiaImg}
            alt="Antes e depois — ortodontia"
            caseLabel="A transformação da Raquel"
            caption="Simulação visual com foto ilustrativa — as fotos reais do caso da Raquel entram aqui após autorização da clínica."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-gold">Resultados Reais</p>
          <h2 className={h2}>A transformação da Raquel</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Raquel chegou até a NC Odontologia insegura com um sorriso que escondia há anos. Com um
            tratamento ortodôntico bem planejado — e muita paciência dos dois lados — hoje ela sorri
            sem pensar duas vezes.
          </p>
          <p className="mt-4 border-l border-gold pl-5 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a confiança
            de se olhar no espelho e gostar do que vê.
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
          <p className="eyebrow text-gold">Perguntas frequentes</p>
          <h2 className={h2}>Dúvidas frequentes sobre odontologia</h2>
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
        <p className="eyebrow text-gold">Pacientes felizes</p>
        <h2 className={h2}>O que dizem sobre nós</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Resultados reais de quem confiou na NC Odontologia para cuidar do sorriso.</p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map(([name, text], i) => (
          <Reveal key={name} delay={i * 70} className="bg-background p-8 md:p-10">
            <div className="flex gap-1 text-gold">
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
