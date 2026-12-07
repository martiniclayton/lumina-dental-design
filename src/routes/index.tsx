import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Treatments } from "@/components/site/Treatments";
import { HowItWorks } from "@/components/site/HowItWorks";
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
            <Reveal className="mt-16" delay={100}>
              <BeforeAfter
                image="/hero-poster.jpg?v=2"
                alt="Sorriso natural com dentes brancos em fundo claro"
                caption="Simulação visual com foto ilustrativa — os casos reais da clínica entram aqui após autorização."
              />
            </Reveal>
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
