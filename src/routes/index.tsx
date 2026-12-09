import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Treatments } from "@/components/site/Treatments";
import { TreatmentPanels } from "@/components/site/TreatmentPanels";
import { HowItWorks } from "@/components/site/HowItWorks";
import harmonizacaoImg from "@/assets/harmonizacao-hero.jpg";
import ortodontiaImg from "@/assets/ortodontia-hero.jpg";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq } from "@/components/site/Faq";
import { CtaBand } from "@/components/site/CtaBand";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";

const WHATSAPP_URL = "https://wa.me/5511917470620";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NC Odontologia | Clínica odontológica em Cidade Dutra, SP" },
      {
        name: "description",
        content:
          "Há 18 anos em São Paulo: harmonização facial, ortodontia, implantes e próteses com atendimento humanizado, tecnologia e resultados naturais.",
      },
      { property: "og:title", content: "NC Odontologia | Naturalidade e confiança na odontologia" },
      {
        property: "og:description",
        content:
          "Tratamentos personalizados com segurança, conforto e resultados naturais. Agende sua avaliação na NC Odontologia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),

  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <section id="resultados" className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-gold">Antes e depois</p>
              <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
                Cada resultado começa com uma avaliação.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Naturalidade e harmonia começam com uma avaliação individualizada, que respeita o
                seu sorriso e os seus objetivos. Arraste a alça para comparar o antes e o depois.
              </p>
            </Reveal>
          </div>
          <div className="mt-12 md:mt-16">
            <div className="grid gap-0 lg:grid-cols-3">
              <Reveal>
                <BeforeAfter
                  image="/hero-poster.jpg?v=2"
                  alt="Sorriso natural com dentes brancos em fundo claro"
                  caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  overlayLabels
                />
              </Reveal>
              <Reveal delay={100}>
                <BeforeAfter
                  image={harmonizacaoImg}
                  alt="Rosto feminino de perfil com os olhos fechados em luz suave"
                  caseLabel="Preenchimento labial · Toxina botulínica · Rinomodelação"
                  caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  overlayLabels
                />
              </Reveal>
              <Reveal delay={200}>
                <BeforeAfter
                  image={ortodontiaImg}
                  alt="Mulher sorrindo na cadeira do dentista"
                  caseLabel="A transformação da Raquel"
                  caption="Simulação visual com foto ilustrativa — as fotos reais do caso da Raquel entram aqui após autorização da clínica."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  overlayLabels
                />
              </Reveal>
            </div>
          </div>
          <div className="mx-auto max-w-[1400px] px-6 md:px-10">
            <div className="mt-12 text-center">
              <a
                className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-colors duration-400 hover:bg-primary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar avaliação
                <svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <p className="mx-auto mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                Simulação visual com fotos ilustrativas — os casos reais da clínica entram aqui
                após autorização. O resultado de cada tratamento é único.
              </p>
            </div>
          </div>
        </section>
        <Treatments />
        <TreatmentPanels />
        <HowItWorks />
        <About />
        <Team />
        <Testimonials />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
