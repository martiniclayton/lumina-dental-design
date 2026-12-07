import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const faq: Array<[string, string]> = [
  [
    "Onde fica a NC Odontologia?",
    "Rua Rubem Souto de Araújo, 40 — Cidade Dutra, São Paulo - SP, CEP 04835-080. Fica próximo ao Terminal Grajaú, na Zona Sul, e atende também Grajaú, Interlagos, Socorro e Varginha.",
  ],
  [
    "Quais são os horários de atendimento?",
    "Segunda a sexta, das 09:00 às 18:00, e sábado, das 09:00 às 13:00.",
  ],
  [
    "Como faço para agendar uma avaliação?",
    "Pelo WhatsApp (11) 9 1747-0620 ou pelo formulário desta página — o envio abre uma conversa no WhatsApp da clínica com a sua mensagem já preenchida.",
  ],
  [
    "Quais tratamentos a clínica oferece?",
    "Harmonização Facial, Ortodontia, Dentística, Periodontia, Implante Dental e Prótese Dental. Veja os detalhes de cada um na seção de tratamentos desta página.",
  ],
  [
    "Quanto custa um tratamento?",
    "Os valores são definidos na avaliação, após o plano de tratamento personalizado. A clínica não publica tabela de preços.",
  ],
  ["A clínica atende convênios?", "A confirmar com a clínica."],
  ["Vocês atendem urgências?", "A confirmar com a clínica."],
];

export function Faq() {
  return (
    <section id="faq" className="bg-offwhite py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow text-lilac">Dúvidas frequentes</p>
            <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight md:text-[2.6rem]">
              Perguntas frequentes
            </h2>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-6" delay={80}>
            <Accordion type="single" collapsible className="border-t border-border">
              {faq.map(([q, a], i) => (
                <AccordionItem key={q} value={`item-${i}`} className="border-b border-border">
                  <AccordionTrigger className="py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink hover:no-underline">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
