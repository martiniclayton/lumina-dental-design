import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/ortodontia-hero.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Footer } from "@/components/site/Footer";
import { SectionShell } from "@/components/site/SectionShell";
import { TreatmentPageHeader } from "@/components/site/TreatmentPageHeader";
import { TreatmentFinalCta } from "@/components/site/TreatmentFinalCta";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/ortodontia")({
  head: () => ({
    meta: [
      { title: "Ortodontia em São Paulo | Aparelhos e Alinhadores — NC Odontologia" },
      {
        name: "description",
        content:
          "Ortodontia com planejamento personalizado na NC Odontologia, Cidade Dutra — SP. Aparelho fixo metálico, estético, removível e alinhadores transparentes.",
      },
      {
        property: "og:title",
        content: "Ortodontia | Muito além de dentes alinhados — NC Odontologia",
      },
      {
        property: "og:description",
        content:
          "Mordida equilibrada, mastigação eficiente e higiene facilitada: tratamento ortodôntico planejado e acompanhado de perto.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ortodontia,
});

const problems = [
  {
    n: "01",
    name: "Dificuldade para mastigar",
    text: "Mastigar bem é o primeiro passo da digestão. Dentes fora do lugar dificultam esse processo, mesmo sem você perceber.",
  },
  {
    n: "02",
    name: "Maior acúmulo de placa",
    text: "Regiões desalinhadas são mais difíceis de higienizar, favorecendo o acúmulo de placa bacteriana entre os dentes.",
  },
  {
    n: "03",
    name: "Desgaste dentário",
    text: "Quando a mordida não encaixa direito, alguns dentes trabalham mais do que deveriam e desgastam mais rápido.",
  },
  {
    n: "04",
    name: "Dores na mordida",
    text: "O encaixe incorreto entre os dentes pode gerar dores na mandíbula, no rosto e até dores de cabeça frequentes.",
  },
  {
    n: "05",
    name: "Dificuldade na higiene",
    text: "Fio dental e escova não alcançam da mesma forma quando os dentes estão apinhados ou tortos.",
  },
  {
    n: "06",
    name: "Insegurança ao sorrir",
    text: "Sorrir é natural. Quando isso vira desconforto, a autoestima também é afetada.",
  },
];

const planning = [
  {
    n: "01",
    title: "Diagnóstico",
    text: "entender exatamente o que precisa ser corrigido, com exames e uma avaliação detalhada.",
  },
  {
    n: "02",
    title: "Planejamento",
    text: "definir o caminho ideal para o seu caso, com prazos e objetivos claros.",
  },
  {
    n: "03",
    title: "Acompanhamento",
    text: "ajustar o tratamento ao longo do caminho, sempre que necessário.",
  },
  {
    n: "04",
    title: "Colaboração do paciente",
    text: "seguir as orientações no dia a dia faz toda a diferença no resultado final.",
  },
];

const appliances = [
  {
    n: "01",
    tag: "Mais popular",
    name: "Aparelho Fixo Metálico",
    text: "Indicado para correções de qualquer complexidade, do mais simples ao mais desafiador. Alta eficiência, ampla experiência da equipe e o melhor custo-benefício — ideal para quem busca um tratamento completo sem abrir mão da economia.",
  },
  {
    n: "02",
    tag: "Mais discreto",
    name: "Aparelho Fixo Estético",
    text: "Indicado para quem precisa de correção, mas quer discrição no dia a dia. Bráquetes transparentes, mesma eficiência do metálico, com visual muito mais discreto — para quem prioriza a estética sem abrir mão da qualidade.",
  },
  {
    n: "03",
    tag: "Uso pontual",
    name: "Aparelho Removível",
    text: "Indicado em fases específicas do tratamento, muitas vezes em crianças e adolescentes, ou em correções pontuais. Pode ser retirado para comer e higienizar, trazendo mais conforto no início — recomendado para pacientes em fase de crescimento, avaliados caso a caso.",
  },
  {
    n: "04",
    tag: "Máximo conforto",
    name: "Alinhadores Transparentes",
    text: "Indicado para quem busca o máximo de discrição e praticidade. Praticamente invisíveis, removíveis e muito confortáveis no uso diário — para adultos e adolescentes que querem alinhar os dentes sem abrir mão da rotina.",
  },
];

const journey = [
  {
    title: "Avaliação",
    text: "Você agenda pelo WhatsApp e vem conhecer a clínica. Analisamos seu caso com carinho e explicamos tudo.",
  },
  {
    title: "Planejamento",
    text: "Montamos o plano ideal para o seu sorriso, com prazos e valores claros — sem surpresas.",
  },
  {
    title: "Instalação",
    text: "Colocamos o aparelho com cuidado, em um procedimento tranquilo e indolor.",
  },
  {
    title: "Acompanhamento",
    text: "Consultas mensais para ajustar o tratamento e garantir que tudo caminhe como planejado.",
  },
  {
    title: "Contenção",
    text: "Ao final, orientamos o uso da contenção para manter o resultado por toda a vida.",
  },
];

const faq = [
  {
    q: "O aparelho dói?",
    a: "Nos primeiros dias após a instalação ou os ajustes mensais, é comum sentir uma leve pressão nos dentes. É sinal de que o aparelho está funcionando, e passa rápido.",
  },
  {
    q: "Quanto tempo dura o tratamento?",
    a: "Varia de pessoa para pessoa, mas em média fica entre 12 e 36 meses. Na avaliação, você recebe uma estimativa para o seu caso.",
  },
  {
    q: "Adulto pode usar aparelho?",
    a: "Sim! Não existe idade limite para alinhar os dentes e corrigir a mordida. Grande parte dos nossos pacientes começa o tratamento já na vida adulta.",
  },
  {
    q: "Vou precisar extrair dentes?",
    a: "Na maioria dos casos, não. A extração só é indicada quando realmente necessária, e isso é sempre conversado com você antes de qualquer decisão.",
  },
  {
    q: "O aparelho estético é tão eficiente quanto o metálico?",
    a: "Sim. O aparelho estético tem a mesma eficiência do metálico — a diferença está apenas na discrição, não no resultado.",
  },
  {
    q: "Como sei qual aparelho é o certo para mim?",
    a: "Depende do seu caso, da sua rotina e do seu objetivo. É exatamente isso que avaliamos com você na consulta inicial, com total transparência.",
  },
  {
    q: "O tratamento pode ser parcelado?",
    a: "Sim. Os valores variam conforme o tipo de aparelho e a complexidade do caso, e trabalhamos com parcelamento facilitado para caber no seu bolso.",
  },
];

const reviews = [
  {
    name: "Raquel De Freitas Silva",
    initials: "RF",
    text: "Adorei fazer meu tratamento! Todos sempre muito atenciosos comigo e me senti segura durante todo o processo. Fiz ortodontia e harmonização facial, e fiquei muito feliz com os resultados. Tudo ficou muito natural, exatamente como eu esperava.",
  },
  {
    name: "Gediel Souza Pereira",
    initials: "GS",
    text: "Clínica com excelentes profissionais, que explica o tratamento de forma clara, sendo honesto sobre a saúde bucal, é um sinal de competência e transparência, além de serem atenciosos, demonstrando preocupações genuínas com o seu conforto, fazendo você se sentir à vontade durante a consulta. Um ambiente acolhedor para cuidar do seu sorriso com tranquilidade.",
  },
  {
    name: "Gabriel Kineipp",
    initials: "GK",
    text: "O profissionalismo é algo que sobra neste local! Dentista Ygor sempre muito atencioso e focado no bem estar do paciente, entregando um resultado fantástico em todas as consultas. Com certeza ganharam mais um cliente. Super recomendo.",
  },
  {
    name: "Jessica Rodrigues",
    initials: "JR",
    text: "A melhor clínica! Com os melhores atendentes e principalmente dentistas excepcionais, não troco por nada.",
  },
];

function Ortodontia() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Problems />
        <Planning />
        <Appliances />
        <Journey />
        <Results />
        <Faq />
        <Reviews />
        <TreatmentFinalCta
          title="Vamos planejar o seu novo sorriso?"
          text="Agende uma avaliação e descubra qual tratamento ortodôntico é o mais indicado para você."
          ctaLabel="Agendar minha avaliação"
          extra="Cidade Dutra, Zona Sul de São Paulo – próximo ao Terminal Grajaú · Seg–Sex: 09h–18h · Sáb: 09h–13h · (11) 9 1747-0620"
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
          <p className="eyebrow text-lilac">Ortodontia · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Muito além de dentes alinhados. Um sorriso saudável para toda a vida.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Cada tratamento ortodôntico é planejado para melhorar a saúde bucal, a função da
            mordida e a harmonia do sorriso, respeitando as necessidades e os objetivos de cada
            paciente.
          </p>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Tratamentos personalizados para transformar seu sorriso com saúde e naturalidade.
          </p>
          <div className="mt-10">
            <a
              href="#agendar"
              className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"
            >
              Agendar minha avaliação
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
          </div>
          <div className="mt-14 grid max-w-md grid-cols-2 border-t border-border pt-8">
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
            <img
              src={heroImg}
              alt="Paciente sorrindo com dentes alinhados em clínica odontológica clara"
              width={1536}
              height={1920}
              className="aspect-[4/5] w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-lilac/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Problems() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Por que tratar o seu sorriso</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Dentes desalinhados afetam a sua saúde, não só a estética
          </h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Quando os dentes estão desalinhados, os efeitos aparecem no seu dia a dia — muitas
            vezes, sem você perceber:
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => (
          <Reveal
            key={p.n}
            delay={i * 70}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10"
          >
            <span className="eyebrow text-muted-foreground">{p.n}</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">
              {p.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12" delay={120}>
        <p className="max-w-3xl border-l border-lilac pl-6 text-sm leading-relaxed text-muted-foreground">
          Cuidar do alinhamento não é sobre estética. É sobre saúde bucal — e sobre viver sem se
          preocupar com o próprio sorriso.
        </p>
      </Reveal>
    </SectionShell>
  );
}

function Planning() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Planejamento</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          O tratamento começa antes do aparelho
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Nenhum aparelho, sozinho, corrige um sorriso. O resultado real depende de um processo bem
          conduzido, com atenção em cada etapa:
        </p>
      </Reveal>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {planning.map((s, i) => (
          <Reveal
            key={s.n}
            delay={i * 80}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10"
          >
            <span className="eyebrow text-muted-foreground">{s.n}</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12" delay={120}>
        <p className="max-w-3xl border-l border-lilac pl-6 text-sm leading-relaxed text-muted-foreground">
          Por isso, na NC Odontologia, nossos ortodontistas planejam cada tratamento de forma
          individual — nunca dois sorrisos são tratados do mesmo jeito.
        </p>
      </Reveal>
    </SectionShell>
  );
}

function Appliances() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Tipos de aparelho</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Qual aparelho faz sentido para você?
          </h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Conheça os aparelhos que oferecemos. Na avaliação, indicamos aquele que realmente faz
            sentido para o seu tratamento.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {appliances.map((a, i) => (
          <Reveal
            key={a.n}
            delay={i * 70}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">{a.n}</span>
              <span className="eyebrow rounded-lg border border-lilac/30 px-3 py-1 text-[0.55rem] text-accent-foreground">
                {a.tag}
              </span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">
              {a.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12" delay={120}>
        <p className="max-w-3xl border-l border-lilac pl-6 text-sm leading-relaxed text-muted-foreground">
          Na avaliação, você entende com clareza qual aparelho ortodôntico faz mais sentido para o
          seu sorriso — com total transparência sobre prazos e valores.
        </p>
      </Reveal>
    </SectionShell>
  );
}

function Journey() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          Simples assim: do primeiro contato ao sorriso novo
        </h2>
      </Reveal>

      <ol className="mt-16 border-t border-border">
        {journey.map((j, i) => (
          <Reveal
            key={j.title}
            as="li"
            delay={i * 70}
            className="group grid items-baseline gap-4 border-b border-border py-8 md:grid-cols-12 md:py-10"
          >
            <span className="font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 group-hover:text-lilac md:col-span-2">
              0{i + 1}
            </span>
            <div className="md:col-span-10">
              <p className="text-[1.05rem] font-medium tracking-tight text-ink">{j.title}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {j.text}
              </p>
            </div>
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
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-lilac">Resultados Reais</p>
          <h2 className="mt-6 max-w-[22ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            A transformação da Raquel
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Raquel chegou até a NC Odontologia insegura com um sorriso que escondia há anos. Com um
            tratamento ortodôntico bem planejado — e muita paciência dos dois lados — hoje ela sorri
            sem pensar duas vezes.
          </p>
          <blockquote className="mt-8 max-w-lg border-l border-lilac pl-6 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a confiança
            de se olhar no espelho e gostar do que vê.
          </blockquote>
          <div className="mt-10">
            <a
              href="https://wa.me/5511917470620"
              target="_blank"
              rel="noreferrer"
              className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"
            >
              Quero transformar meu sorriso
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
          </div>
        </Reveal>
        <Reveal className="md:col-span-7" delay={80}>
          <BeforeAfter
            image={heroImg}
            alt="Paciente sorrindo com dentes alinhados em clínica odontológica clara"
            caseLabel="A transformação da Raquel"
            caption="Simulação visual com foto ilustrativa — as fotos reais do caso da Raquel entram aqui após autorização da clínica."
          />
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Faq() {
  return (
    <SectionShell className="bg-offwhite">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow text-lilac">Dúvidas frequentes</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Perguntas Frequentes
          </h2>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6" delay={80}>
          <Accordion type="single" collapsible className="border-t border-border">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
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
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Depoimentos</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          Resultados reais, histórias reais
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
        {reviews.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <figure className="h-full bg-background p-8 transition-colors duration-500 hover:bg-offwhite md:p-10">
              <div className="flex gap-1" aria-label="5 de 5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-3.5 fill-lilac text-lilac" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm text-ink">{t.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    Avaliação no Google
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
