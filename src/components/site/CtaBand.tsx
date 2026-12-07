import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const WHATSAPP_URL = "https://wa.me/5511917470620";

export function CtaBand() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");
  const nomeRef = useRef<HTMLInputElement>(null);
  const telefoneRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nome) {
      nomeRef.current?.focus();
      return;
    }
    if (!telefone) {
      telefoneRef.current?.focus();
      return;
    }
    window.open(
      WHATSAPP_URL +
        "?text=" +
        encodeURIComponent(
          "Olá! Meu nome é " + nome + ". Meu telefone é " + telefone + "." + (mensagem ? " " + mensagem : ""),
        ),
      "_blank",
    );
  };

  return (
    <section id="agendamento" className="relative overflow-hidden bg-lilac-wash py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 size-72 border border-lilac-soft/60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-[-6rem] size-96 border border-lilac-soft/50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 hidden h-px w-[70%] -translate-x-1/2 bg-lilac-soft/60 md:block"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
        <Reveal>
          <p className="eyebrow text-lilac">Agendamento</p>
          <h2 className="mx-auto mt-8 max-w-[24ch] text-[2rem] font-medium leading-[1.12] tracking-tight md:text-[2.9rem]">
            Vamos conversar sobre o seu sorriso?
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Nossa equipe está pronta para entender sua necessidade e indicar o tratamento mais
            adequado para você.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="arrow-move mt-12 inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-colors duration-400 hover:bg-primary"
          >
            Agendar minha avaliação
            <ArrowRight className="arrow size-4" strokeWidth={1.2} />
          </a>
          <p className="eyebrow mt-8 text-muted-foreground">
            WhatsApp: (11) 9 1747-0620 · Seg–sex 09:00–18:00 · Sáb 09:00–13:00
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-16 max-w-2xl text-left">
          <form
            onSubmit={handleSubmit}
            className="border border-border bg-background p-8 shadow-soft md:p-10"
          >
            <h3 className="text-[1.3rem] font-medium tracking-tight text-ink">
              Prefere que a gente te chame?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Preencha os dados abaixo e envie — sua mensagem vai direto para o WhatsApp da
              clínica.
            </p>
            <div className="mt-10 space-y-8">
              <div>
                <label htmlFor="nome" className="eyebrow text-muted-foreground">
                  Nome
                </label>
                <input
                  ref={nomeRef}
                  id="nome"
                  name="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="mt-3 w-full border-b border-input bg-transparent px-1 py-4 text-[0.95rem] text-ink outline-none transition-colors duration-300 focus:border-lilac"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="eyebrow text-muted-foreground">
                  Telefone
                </label>
                <input
                  ref={telefoneRef}
                  id="telefone"
                  name="telefone"
                  type="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className="mt-3 w-full border-b border-input bg-transparent px-1 py-4 text-[0.95rem] text-ink outline-none transition-colors duration-300 focus:border-lilac"
                />
              </div>
              <div>
                <label htmlFor="mensagem" className="eyebrow text-muted-foreground">
                  Como podemos ajudar?
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  className="mt-3 w-full resize-none border-b border-input bg-transparent px-1 py-4 text-[0.95rem] text-ink outline-none transition-colors duration-300 focus:border-lilac"
                />
              </div>
            </div>
            <button
              type="submit"
              className="arrow-move mt-10 inline-flex w-full items-center justify-center gap-3 rounded-lg border border-lilac/40 bg-lilac-wash px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-accent-foreground transition-colors duration-400 hover:bg-lilac hover:text-primary-foreground sm:w-auto"
            >
              Enviar pelo WhatsApp
              <ArrowRight className="arrow size-4" strokeWidth={1.2} />
            </button>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Ao enviar, o WhatsApp será aberto com a sua mensagem pronta — nada é enviado sem a
              sua confirmação.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
