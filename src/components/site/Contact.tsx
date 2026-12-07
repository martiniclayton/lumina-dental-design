import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const WHATSAPP_URL = "https://wa.me/5511917470620";

export function Contact() {
  return (
    <section id="localizacao" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-lilac">Localização</p>
          <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
            Estamos em Cidade Dutra, Zona Sul
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-20">
          <Reveal className="md:col-span-5">
            <dl className="border-t border-border">
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Endereço</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  Rua Rubem Souto de Araújo, 40 — Cidade Dutra, São Paulo - SP · CEP 04835-080
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Referência</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  Próximo ao Terminal Grajaú · Atende Grajaú, Interlagos, Socorro e Varginha
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Telefone / WhatsApp</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-300 hover:text-lilac"
                  >
                    (11) 9 1747-0620
                  </a>
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">E-mail</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  <a
                    href="mailto:ncodontologia99@gmail.com"
                    className="transition-colors duration-300 hover:text-lilac"
                  >
                    ncodontologia99@gmail.com
                  </a>
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Horários</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  Segunda a sexta: 09:00 às 18:00 · Sábado: 09:00 às 13:00
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={100}>
            <div className="relative border border-border bg-offwhite">
              <div className="flex aspect-[16/10] items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto size-5 text-lilac" strokeWidth={1.2} />
                  <p className="mt-4 font-display text-lg font-medium tracking-tight text-ink">
                    Cidade Dutra — São Paulo
                  </p>
                  <p className="eyebrow mt-2 text-muted-foreground">Próximo ao Terminal Grajaú</p>
                </div>
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-6 border border-lilac-soft/50" />
            </div>

            <a
              href="https://maps.google.com/?q=Rua+Rubem+Souto+de+Araújo,+40+-+Cidade+Dutra,+São+Paulo"
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-move mt-8 inline-flex items-center gap-3 border-b border-lilac/60 pb-2 text-[0.78rem] tracking-wide text-ink"
            >
              Como chegar
              <ArrowRight className="arrow size-4 text-lilac" strokeWidth={1.2} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
