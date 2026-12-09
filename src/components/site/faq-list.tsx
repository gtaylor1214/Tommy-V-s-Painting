import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq } from "@/lib/faq";

function Answer({ text }: { text: string }) {
  const parts = text.split(/(\[Client to provide[^\]]*\])/g);
  return (
    <p>
      {parts.map((p, i) =>
        p.startsWith("[Client to provide") ? (
          <span key={i} className="rounded-full bg-surface px-2 py-0.5 font-heading text-[13px] font-semibold text-accent-text">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </p>
  );
}

export function FaqList({ items, firstOpen = true }: { items: Faq[]; firstOpen?: boolean }) {
  return (
    <Accordion defaultValue={firstOpen ? ["faq-0"] : undefined}>
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>
            <Answer text={f.a} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
