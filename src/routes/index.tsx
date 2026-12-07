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
        <Treatments />
        <TreatmentPanels />
        <HowItWorks />
        <About />
        <Team />
        <section id="resultados" className="bg-background py-28 md:py-36">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-lilac">Resultados</p>
              <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
                Antes e depois
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Arraste a linha para comparar. O resultado de cada tratamento é único — o seu plano
                é construído na avaliação.
              </p>
            </Reveal>
          </div>
          <div className="mx-auto mt-16 max-w-[1400px] md:px-10">
            <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
              <Reveal>
                <BeforeAfter
                  image="/hero-poster.jpg?v=2"
                  alt="Sorriso natural com dentes brancos em fundo claro"
                  caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  labelsClassName="px-6 md:px-0"
                />
              </Reveal>
              <Reveal delay={100}>
                <BeforeAfter
                  image={harmonizacaoImg}
                  alt="Rosto feminino de perfil com os olhos fechados em luz suave"
                  caseLabel="Preenchimento labial · Toxina botulínica · Rinomodelação"
                  caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  labelsClassName="px-6 md:px-0"
                />
              </Reveal>
              <Reveal delay={200}>
                <BeforeAfter
                  image={ortodontiaImg}
                  alt="Mulher sorrindo na cadeira do dentista"
                  caseLabel="A transformação da Raquel"
                  caption="Simulação visual com foto ilustrativa — as fotos reais do caso da Raquel entram aqui após autorização da clínica."
                  aspectClass="aspect-[4/5] md:aspect-[16/10]"
                  labelsClassName="px-6 md:px-0"
                />
              </Reveal>
            </div>
          </div>
        </section>
        <Testimonials />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
