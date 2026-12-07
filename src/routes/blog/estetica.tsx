import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/harmonizacao-hero.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Footer } from "@/components/site/Footer";
import { SectionShell } from "@/components/site/SectionShell";
import { TreatmentPageHeader } from "@/components/site/TreatmentPageHeader";
import { TreatmentFinalCta } from "@/components/site/TreatmentFinalCta";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/blog/estetica")({
  head: () => ({
    meta: [
      { title: "Estética Facial e Dental em São Paulo | NC Odontologia" },
      { name: "description", content: "Harmonização facial, clareamento e facetas em resina com planejamento personalizado na NC Odontologia, Cidade Dutra — SP. Resultados naturais, sem exageros." },
      { property: "og:title", content: "Estética | NC Odontologia" },
      { property: "og:description", content: "Realce a sua beleza natural com procedimentos estéticos planejados para você." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogEstetica,
});

const h2 = "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.5rem]";
const cell = "group bg-background p-8 transition-colors duration-500 hover:bg-gold-wash md:p-10";
const btn = "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90";
const cardLink = "eyebrow mt-8 inline-block border-b border-gold/50 pb-1 text-ink transition-colors duration-300 hover:text-gold";

const solutions = [
  ["Toxina Botulínica", "Mais popular", "Suaviza linhas de expressão enquanto preserva a naturalidade do seu rosto."],
  ["Preenchimento com Ácido Hialurônico", "Volume e contorno", "Recupera volume perdido e melhora a harmonia facial com equilíbrio."],
  ["Rinomodelação", "Sem cirurgia", "Ajusta pequenos detalhes do nariz com sutileza, respeitando a harmonia natural do seu rosto."],
  ["Fios de PDO", "Lifting sem bisturi", "Auxiliam na sustentação dos tecidos e estimulam colágeno de forma progressiva."],
  ["Microagulhamento com Ativos", "Hidratação profunda", "Devolve viço e luminosidade à pele, com um cuidado leve e contínuo."],
  ["Bioestimulador de Colágeno", "Estimulação de colágeno", "Estimula naturalmente a produção de colágeno para melhorar firmeza e qualidade da pele."],
];

const dentistica = [
  ["Clareamento Dental", "Ajuda a recuperar o brilho do sorriso de forma segura e planejada, respeitando as características e a sensibilidade de cada paciente."],
  ["Restaurações Estéticas", "Reconstrução de dentes afetados por cáries, fraturas ou restaurações antigas, buscando devolver função, resistência e aparência natural."],
  ["Facetas em Resina", "Indicadas para corrigir pequenos detalhes de formato, proporção, cor ou espaços entre os dentes, com planejamento individualizado e abordagem conservadora."],
  ["Reconstruções Dentárias", "Recuperação de dentes desgastados ou fraturados, preservando o máximo possível da estrutura dental."],
  ["Ajustes Estéticos do Sorriso", "Pequenas correções que podem melhorar a harmonia do sorriso sem modificar a identidade do paciente."],
];

const faq = [
  ["Vou ficar com o rosto artificial?", "Não, quando bem indicada. Nosso objetivo é sempre a naturalidade: trabalhamos com quantidades adequadas ao seu rosto, respeitando seus traços únicos. O resultado deve te fazer bem — não chamar atenção por ser exagerado."],
  ["Quanto tempo dura o resultado?", "Varia por tratamento: a toxina botulínica dura em média de 4 a 6 meses, preenchimentos entre 8 e 18 meses, e bioestimuladores podem durar até 2 anos. Definimos isso com você na avaliação."],
  ["Dói?", "A maioria dos procedimentos causa pouco desconforto. Usamos anestesia tópica ou local quando indicado, para garantir conforto durante toda a sessão."],
  ["O clareamento enfraquece os dentes?", "Quando realizado com indicação e acompanhamento profissional, o clareamento não enfraquece os dentes. O tratamento deve ser planejado de acordo com a saúde bucal e a sensibilidade de cada paciente."],
  ["Facetas em resina desgastam os dentes?", "Isso depende de cada caso. Em muitas situações, é possível trabalhar de forma conservadora, com pouco ou nenhum desgaste. A indicação correta só pode ser feita após avaliação."],
  ["Como sei qual tratamento é o certo para mim?", "É exatamente para isso que existe a avaliação. Analisamos sua face, ouvimos suas expectativas e explicamos as opções com transparência, sem indicações desnecessárias."],
];

const reviews = [
  ["Carla Coutinho", "Fiz alguns procedimentos como botox, lábios, rinomodelação e bioestimulador. Fiz com o Dr. Ygor, um excelente profissional, estava com medo e várias dúvidas de como iria ficar, se iria doer. Recebi todo o apoio, tiraram todas as minhas dúvidas, foram muito pacientes comigo e fui muito bem recebida na clínica. Super indico quem tem vontade de fazer procedimentos estéticos vá lá, bata um papo com a equipe, que vão te ajudar de uma maneira incrível."],
  ["Sara de Freitas Silva", "Minha experiência na NC Odontologia foi excelente do início ao fim. A clínica é moderna, muito organizada e transmite confiança desde a chegada. Fiz preenchimento labial e o resultado ficou exatamente como eu queria: lábios definidos, naturais e sem exagero. O Dr. Ygor foi muito cuidadoso, atencioso e explicou todo o procedimento, o que me deixou muito tranquila. Recomendo a clínica com toda a confiança!"],
  ["Erika Fagundes", "Tinha muito receio de fazer a rinomodelação, mas me senti acolhida e segura desde a primeira consulta. O Dr. Ygor explicou cada etapa com atenção e o resultado ficou natural e harmonioso, exatamente como eu queria. Voltarei e indicarei a NC Odontologia!"],
  ["Raquel De Freitas Silva", "Adorei fazer meu tratamento! Todos sempre muito atenciosos comigo e me senti segura durante todo o processo. Fiz ortodontia e harmonização facial, e fiquei muito feliz com os resultados. Tudo ficou muito natural, exatamente como eu esperava."],
];

function BlogEstetica() {
  return (
    <div className="min-h-screen bg-background">
      <TreatmentPageHeader />
      <main>
        <HeroSection />
        <Hub />
        <Harmonizacao />
        <Dentistica />
        <Results />
        <Faq />
        <Reviews />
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
          <p className="eyebrow text-gold">Blog · Estética</p>
          <h1 className="mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem] md:text-[2.9rem]">
            Estética que respeita a sua identidade.
          </h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Um bom tratamento não deve transformar o paciente em outra pessoa. Deve valorizar suas
            características, corrigir aquilo que incomoda e manter o sorriso com aparência natural.
            Na NC Odontologia, cada detalhe é planejado de forma individual.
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
            <img src={heroImg} alt="Rosto feminino de perfil com os olhos fechados em luz suave" width={1920} height={1280} className="aspect-[4/5] w-full object-cover" />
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
          <p className="eyebrow text-gold">Estética na NC Odontologia</p>
          <h2 className={h2}>O que a clínica oferece em estética</h2>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Dois caminhos para realçar a sua beleza natural, sempre com avaliação individual
            antes de qualquer procedimento — sem pacotes prontos.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
        <Reveal className={cell}>
          <span className="eyebrow text-muted-foreground">01</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Harmonização Facial</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Toxina botulínica, preenchimento com ácido hialurônico, rinomodelação, fios de PDO,
            microagulhamento e bioestimulador de colágeno — com planejamento individualizado para
            cada paciente.
          </p>
          <Link to="/harmonizacao-facial" className={cardLink}>
            Ver harmonização facial
          </Link>
        </Reveal>
        <Reveal delay={70} className={cell}>
          <span className="eyebrow text-muted-foreground">02</span>
          <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Dentística Estética</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Clareamento dental, restaurações estéticas, facetas em resina, reconstruções dentárias
            e ajustes estéticos do sorriso — saúde, função e estética com naturalidade.
          </p>
          <Link to="/dentistica" className={cardLink}>
            Ver dentística
          </Link>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Harmonizacao() {
  return (
    <SectionShell className="bg-offwhite">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-gold">Harmonização facial</p>
        <h2 className={h2}>Procedimentos para realçar a sua beleza natural</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Mais do que realizar procedimentos, a harmonização facial deve respeitar a individualidade
          de cada paciente — com resultados naturais, seguros e elegantes.
        </p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map(([name, tag, text], i) => (
          <Reveal key={name} delay={(i % 3) * 70} className={cell}>
            <span className="eyebrow text-muted-foreground">{tag}</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <Link to="/harmonizacao-facial" className={cardLink}>
          Ver todos os detalhes da harmonização facial
        </Link>
      </Reveal>
    </SectionShell>
  );
}

function Dentistica() {
  return (
    <SectionShell>
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-gold">Dentística estética</p>
        <h2 className={h2}>Saúde, função e estética para o seu sorriso</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          A indicação depende da saúde dos dentes, das características do sorriso e do resultado
          desejado. A avaliação permite definir a opção mais segura e adequada.
        </p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {dentistica.map(([name, text], i) => (
          <Reveal key={name} delay={(i % 3) * 70} className={cell}>
            <span className="eyebrow text-muted-foreground">0{i + 1}</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">{name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <Link to="/dentistica" className={cardLink}>
          Ver todos os detalhes da dentística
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
            image={heroImg}
            alt="Antes e depois — harmonização facial"
            caseLabel="Preenchimento labial · Toxina botulínica · Rinomodelação"
            caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
          />
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
          <p className="eyebrow text-gold">Naturalidade</p>
          <h2 className={h2}>Resultados que respeitam a sua identidade.</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Muitas pacientes chegam à NC Odontologia querendo suavizar sinais do tempo e realçar a
            própria beleza, sem perder a naturalidade. Com a harmonização facial bem planejada — e
            todo o cuidado da equipe — devolvemos equilíbrio, leveza e autoestima, respeitando os
            seus traços.
          </p>
          <p className="mt-4 border-l border-gold pl-5 text-sm leading-relaxed text-ink">
            Essa é a transformação que buscamos para cada paciente: não outra pessoa, mas a sua
            melhor versão.
          </p>
          <a href="https://wa.me/5511917470620" target="_blank" rel="noreferrer" className={`${btn} mt-10`}>
            Quero agendar minha avaliação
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
          <h2 className={h2}>Dúvidas frequentes sobre estética</h2>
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
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Resultados reais de quem confiou na NC Odontologia para cuidar do sorriso e do rosto.</p>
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
