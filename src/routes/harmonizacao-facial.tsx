import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Star } from "lucide-react";
import heroImg from "@/assets/harmonizacao-hero.jpg";
import proImg from "@/assets/pro-2.jpg";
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

export const Route = createFileRoute("/harmonizacao-facial")({
  head: () => ({
    meta: [
      { title: "Harmonização Facial em São Paulo | NC Odontologia" },
      {
        name: "description",
        content:
          "Harmonização facial com planejamento individual e resultados naturais na NC Odontologia, Cidade Dutra — SP. Toxina botulínica, preenchimento, rinomodelação e mais.",
      },
      {
        property: "og:title",
        content: "Harmonização Facial | Naturalidade em primeiro lugar — NC Odontologia",
      },
      {
        property: "og:description",
        content:
          "Valorizamos seus traços e respeitamos sua identidade: avaliação individual e resultados naturais em harmonização facial.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HarmonizacaoFacial,
});

const steps = [
  {
    n: "01",
    title: "Escuta",
    text: "Entender suas expectativas e o que te fez buscar a avaliação.",
  },
  {
    n: "02",
    title: "Avaliação",
    text: "Analisar sua anatomia facial com atenção técnica e olhar clínico.",
  },
  {
    n: "03",
    title: "Planejamento",
    text: "Definir exatamente o que faz sentido para o seu rosto, e o que não faz.",
  },
  {
    n: "04",
    title: "Acompanhamento",
    text: "Ajustar o cuidado ao longo do caminho, sempre que necessário.",
  },
];

const complaints = [
  {
    name: "Rugas de expressão",
    text: "Marcas que aparecem com o tempo e os movimentos naturais do rosto.",
  },
  {
    name: "Assimetrias",
    text: "Pequenas diferenças entre os lados do rosto que podem ser equilibradas.",
  },
  {
    name: "Perda de volume",
    text: "Áreas que perderam preenchimento natural ao longo dos anos.",
  },
  {
    name: "Lábios",
    text: "Contorno e volume labial, sempre com equilíbrio e naturalidade.",
  },
  {
    name: "Contorno facial",
    text: "Definição do formato do rosto, respeitando suas proporções.",
  },
  {
    name: "Flacidez",
    text: "Perda de firmeza da pele, tratada com sustentação e estímulo de colágeno.",
  },
  {
    name: "Envelhecimento",
    text: "Sinais do tempo suavizados de forma gradual, sem perder a naturalidade.",
  },
];

const solutions = [
  {
    n: "01",
    tag: "Mais popular",
    name: "Toxina Botulínica",
    text: "Suaviza linhas de expressão enquanto preserva a naturalidade do seu rosto.",
  },
  {
    n: "02",
    tag: "Volume e contorno",
    name: "Preenchimento com Ácido Hialurônico",
    text: "Recupera volume perdido e melhora a harmonia facial com equilíbrio.",
  },
  {
    n: "03",
    tag: "Sem cirurgia",
    name: "Rinomodelação",
    text: "Ajusta pequenos detalhes do nariz com sutileza, respeitando a harmonia natural do seu rosto.",
  },
  {
    n: "04",
    tag: "Lifting sem bisturi",
    name: "Fios de PDO",
    text: "Auxiliam na sustentação dos tecidos e estimulam colágeno de forma progressiva.",
  },
  {
    n: "05",
    tag: "Hidratação profunda",
    name: "Microagulhamento com Ativos",
    text: "Devolve viço e luminosidade à pele, com um cuidado leve e contínuo.",
  },
  {
    n: "06",
    tag: "Estimulação de colágeno",
    name: "Bioestimulador de Colágeno",
    text: "Estimula naturalmente a produção de colágeno para melhorar firmeza e qualidade da pele.",
  },
];

const journey = [
  {
    title: "Conhecemos você.",
    text: "Antes de falar de procedimentos, ouvimos sua história, suas dúvidas e o que te fez chegar até aqui.",
  },
  {
    title: "Entendemos suas expectativas.",
    text: "Conversamos sobre o que você espera enxergar no espelho — e alinhamos isso com o que é possível, com segurança.",
  },
  {
    title: "Realizamos uma avaliação completa.",
    text: "Analisamos sua anatomia facial com atenção técnica, respeitando suas proporções e características únicas.",
  },
  {
    title: "Planejamos o tratamento.",
    text: "Montamos um plano individualizado, com prazos, valores e resultados esperados — sem pacotes prontos.",
  },
  {
    title: "Executamos apenas aquilo que realmente faz sentido para você.",
    text: "Nada além do necessário. Cada etapa é feita com cuidado, técnica e respeito ao seu tempo.",
  },
];

const faq = [
  {
    q: "Vou ficar com o rosto artificial?",
    a: "Não, quando bem indicada. Nosso objetivo é sempre a naturalidade: trabalhamos com quantidades adequadas ao seu rosto, respeitando seus traços únicos. O resultado deve te fazer bem — não chamar atenção por ser exagerado.",
  },
  {
    q: "A toxina botulínica deixa a expressão travada?",
    a: "Não. Quando aplicado com técnica, o Botox suaviza linhas de expressão sem travar movimentos naturais do rosto. Você continua se expressando normalmente — só sem as marcas de tensão.",
  },
  {
    q: "Quanto tempo dura o resultado?",
    a: "Varia por tratamento: a toxina botulínica dura em média de 4 a 6 meses, preenchimentos entre 8 e 18 meses, e bioestimuladores podem durar até 2 anos. Definimos isso com você na avaliação.",
  },
  {
    q: "Dói?",
    a: "A maioria dos procedimentos causa pouco desconforto. Usamos anestesia tópica ou local quando indicado, para garantir conforto durante toda a sessão.",
  },
  {
    q: "Existe uma idade ideal para começar?",
    a: "Não existe uma idade fixa. Alguns tratamentos são preventivos e podem começar ainda jovem; outros são mais indicados a partir dos primeiros sinais de envelhecimento. Isso é avaliado caso a caso.",
  },
  {
    q: "Posso fazer apenas a toxina botulínica?",
    a: "Sim. Você não precisa combinar tratamentos. Indicamos apenas o que faz sentido para o seu objetivo — mesmo que seja um único procedimento.",
  },
  {
    q: "Como sei qual tratamento é o certo para mim?",
    a: "É exatamente para isso que existe a avaliação. Analisamos sua face, ouvimos suas expectativas e explicamos as opções com transparência, sem indicações desnecessárias.",
  },
  {
    q: "Em quanto tempo vejo o resultado?",
    a: "Depende do procedimento: o Botox costuma mostrar efeito em 7 a 15 dias, o preenchimento tem resultado imediato, e bioestimuladores e fios têm resultado progressivo ao longo de semanas.",
  },
  {
    q: "Como é a recuperação?",
    a: "Na maioria dos casos, não há tempo de recuperação significativo. Pequenas vermelhidões ou inchaços leves podem ocorrer e geralmente desaparecem em poucos dias.",
  },
];

const testimonials = [
  {
    name: "Carla Coutinho",
    initials: "CC",
    text: "Fiz alguns procedimentos como botox, lábios, rinomodelação e bioestimulador. Fiz com o Dr. Ygor, um excelente profissional, estava com medo e várias dúvidas de como iria ficar, se iria doer. Recebi todo o apoio, tiraram todas as minhas dúvidas, foram muito pacientes comigo e fui muito bem recebida na clínica. Super indico quem tem vontade de fazer procedimentos estéticos vá lá, bata um papo com a equipe, que vão te ajudar de uma maneira incrível.",
  },
  {
    name: "Sara de Freitas Silva",
    initials: "SF",
    text: "Minha experiência na NC Odontologia foi excelente do início ao fim. A clínica é moderna, muito organizada e transmite confiança desde a chegada. Fiz preenchimento labial e o resultado ficou exatamente como eu queria: lábios definidos, naturais e sem exagero. O Dr. Ygor foi muito cuidadoso, atencioso e explicou todo o procedimento, o que me deixou muito tranquila. Recomendo a clínica com toda a confiança!",
  },
  {
    name: "Erika Fagundes",
    initials: "EF",
    text: "Tinha muito receio de fazer a rinomodelação, mas me senti acolhida e segura desde a primeira consulta. O Dr. Ygor explicou cada etapa com atenção e o resultado ficou natural e harmonioso, exatamente como eu queria. Voltarei e indicarei a NC Odontologia!",
  },
  {
    name: "Raquel De Freitas Silva",
    initials: "RF",
    text: "Adorei fazer meu tratamento! Todos sempre muito atenciosos comigo e me senti segura durante todo o processo. Fiz ortodontia e harmonização facial, e fiquei muito feliz com os resultados. Tudo ficou muito natural, exatamente como eu esperava.",
  },
];

const professionalBullets = [
  "Formação e atualização constante em harmonização orofacial",
  "Planejamento individualizado para cada paciente",
  "Resultados naturais, sem padronização",
  "Atendimento humanizado, do início ao acompanhamento",
];

function HarmonizacaoFacial() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Planning />
        <Complaints />
        <Solutions />
        <Journey />
        <Results />
        <Faq />
        <Testimonials />
        <Professional />
        <TreatmentFinalCta
          title="Vamos conversar sobre o seu rosto?"
          text="Agende uma avaliação. Vamos entender suas expectativas e indicar somente aquilo que realmente faz sentido para você."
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
          <p className="eyebrow text-lilac">Harmonização Facial · NC Odontologia</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Sua beleza continua sendo sua. Apenas mais leve, equilibrada e natural.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Na NC Odontologia, acreditamos que harmonização facial não é mudar quem você é. É
            valorizar seus traços, respeitar sua identidade e proporcionar resultados naturais para
            que você se sinta ainda mais confiante.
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
              alt="Perfil sereno de paciente em luz natural, representando resultados naturais em harmonização facial"
              width={1920}
              height={1280}
              className="aspect-[4/5] w-full object-cover md:aspect-[4/5]"
            />
            <div aria-hidden className="absolute inset-0 bg-lilac/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Planning() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Planejamento individual</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          Nenhum procedimento sem avaliação individual
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Nenhuma indicação é feita por padrão. Cada decisão nasce de um processo bem conduzido, com
          atenção em cada etapa:
        </p>
      </Reveal>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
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
          Por isso, na NC Odontologia, cada plano de harmonização é individual — nunca dois rostos
          recebem o mesmo tratamento.
        </p>
      </Reveal>
    </SectionShell>
  );
}

function Complaints() {
  return (
    <SectionShell>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">O que tratamos</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            O que podemos tratar?
          </h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Cada rosto tem suas próprias necessidades. Conheça as principais queixas que a
            harmonização facial pode tratar, sempre com planejamento individual.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {complaints.map((c, i) => (
          <Reveal
            key={c.name}
            delay={i * 60}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10"
          >
            <h3 className="text-[1.05rem] font-medium tracking-tight">{c.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
          </Reveal>
        ))}
        <div className="hidden bg-offwhite lg:block" />
      </div>
    </SectionShell>
  );
}

function Solutions() {
  return (
    <SectionShell className="bg-offwhite">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="eyebrow text-lilac">Nossas soluções</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Cada solução, pensada para o seu rosto
          </h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Conheça as principais soluções da harmonização facial e o que cada uma pode fazer pelo
            seu rosto.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => (
          <Reveal
            key={s.n}
            delay={i * 70}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-lilac-wash md:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">{s.n}</span>
              <span className="eyebrow rounded-lg border border-lilac/30 px-3 py-1 text-[0.55rem] text-accent-foreground">
                {s.tag}
              </span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">
              {s.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16" delay={120}>
        <a
          href="#agendar"
          className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"
        >
          Quero descobrir quais procedimentos são ideais para mim
          <ArrowRight className="arrow size-4" strokeWidth={1.4} />
        </a>
      </Reveal>
    </SectionShell>
  );
}

function Journey() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Como funciona</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          Uma jornada tranquila, do primeiro contato ao resultado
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
    <SectionShell className="bg-offwhite">
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-lilac">Naturalidade</p>
          <h2 className="mt-6 max-w-[22ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Resultados que respeitam a sua identidade.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Um bom tratamento não deve transformar o paciente em outra pessoa. Deve valorizar suas
            características, corrigir aquilo que incomoda e manter o sorriso com aparência natural.
            Na NC Odontologia, cada detalhe é planejado de forma individual.
          </p>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Muitas pacientes chegam à NC Odontologia querendo suavizar sinais do tempo e realçar a
            própria beleza, sem perder a naturalidade. Com a harmonização facial bem planejada — e
            todo o cuidado da equipe — devolvemos equilíbrio, leveza e autoestima, respeitando os
            seus traços.
          </p>
          <blockquote className="mt-8 max-w-lg border-l border-lilac pl-6 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não outra pessoa, mas a sua
            melhor versão.
          </blockquote>
          <div className="mt-10">
            <a
              href="https://wa.me/5511917470620"
              target="_blank"
              rel="noreferrer"
              className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"
            >
              Quero agendar minha avaliação
              <ArrowRight className="arrow size-4" strokeWidth={1.4} />
            </a>
          </div>
        </Reveal>
        <Reveal className="md:col-span-7" delay={80}>
          <BeforeAfter
            image={heroImg}
            alt="Perfil sereno de paciente em luz natural, representando resultados naturais em harmonização facial"
            caseLabel="Preenchimento labial · Toxina botulínica · Rinomodelação"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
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

function Testimonials() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-lilac">Depoimentos</p>
        <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
          Resultados reais, histórias reais
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
        {testimonials.map((t, i) => (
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
                <span className="text-sm text-ink">{t.name}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

function Professional() {
  return (
    <SectionShell className="bg-offwhite">
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-5">
          <img
            src={proImg}
            alt="Retrato do Dr. Ygor, cirurgião-dentista da NC Odontologia"
            width={900}
            height={1100}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7" delay={80}>
          <p className="eyebrow text-lilac">Quem cuida de você</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
            Conheça quem vai cuidar do seu tratamento
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Mais do que realizar procedimentos, o Dr. Ygor acredita que harmonização facial deve
            respeitar a individualidade de cada paciente. Seu foco está em resultados naturais,
            seguros e elegantes, sempre priorizando planejamento, técnica e responsabilidade. Cada
            atendimento é realizado com atenção aos detalhes, para que o paciente se sinta
            confortável durante todo o processo.
          </p>
          <ul className="mt-8 grid gap-3">
            {professionalBullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-ink">
                <Check className="size-3.5 shrink-0 text-lilac" strokeWidth={1.6} />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </SectionShell>
  );
}
