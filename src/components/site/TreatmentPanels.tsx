import { Link } from "@tanstack/react-router";
import harmonizacaoImg from "@/assets/harmonizacao-hero.jpg";
import ortodontiaImg from "@/assets/ortodontia-hero.jpg";

// Dois painéis lado a lado, no modelo da terceira seção do minhaestetica
// (dois painéis com mídia + rótulo vertical + CTA em vidro). Sem vídeo:
// a clínica não tem vídeo próprio adequado para estes painéis, então o
// layout é o mesmo, com fotos já usadas no site.
const PANEL_CTA =
  "inline-flex min-h-[52px] items-center justify-center rounded-lg border border-background/60 bg-ink/25 px-6 py-4 text-center text-[0.8rem] font-medium leading-snug text-background backdrop-blur-md transition-colors duration-300 hover:border-gold-soft hover:bg-gold-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background";

export function TreatmentPanels() {
  return (
    <section aria-label="Procedimentos estéticos e tratamentos odontológicos">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-[540px] overflow-hidden text-background lg:h-[680px]">
          <img
            src={harmonizacaoImg}
            alt="Rosto feminino de perfil com os olhos fechados em luz suave"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/25 to-ink/65"
          />
          <h2 className="absolute top-11 left-8 z-10 font-display text-[2rem] font-medium leading-[1.15] [writing-mode:vertical-rl] md:top-12 md:left-11 md:text-[2.5rem]">
            ESTÉTICA
          </h2>
          <div className="absolute inset-x-6 bottom-11 z-10 flex justify-center md:bottom-12">
            <Link to="/blog/estetica" className={PANEL_CTA}>
              PROCEDIMENTOS ESTÉTICOS
            </Link>
          </div>
        </div>
        <div className="relative h-[540px] overflow-hidden text-background lg:h-[680px]">
          <img
            src={ortodontiaImg}
            alt="Mulher sorrindo na cadeira do dentista"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/25 to-ink/65"
          />
          <h2 className="absolute top-11 left-8 z-10 font-display text-[2rem] font-medium leading-[1.15] [writing-mode:vertical-rl] md:top-12 md:left-11 md:text-[2.5rem]">
            ODONTOLOGIA
          </h2>
          <div className="absolute inset-x-6 bottom-11 z-10 flex justify-center md:bottom-12">
            <Link to="/blog/odontologia" className={PANEL_CTA}>
              TRATAMENTOS ODONTOLÓGICOS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
