export type Faq = { q: string; a: string; placeholder?: boolean };

/** Answers marked placeholder are waiting on Tommy and are left out of the FAQ schema. */
export const faqs: Faq[] = [
  {
    q: "Do you give free estimates?",
    a: "Yes. Fill out the estimate form, call or text 303-717-6987, and Tommy will get back to you to talk through your project.",
  },
  {
    q: "What kinds of painting do you do?",
    a: "Every kind of residential painting: interior and exterior, cabinets, decks, fences and sheds, remodels, and new construction and custom homes.",
  },
  {
    q: "What areas do you serve?",
    a: "We work in the Grand Junction, Colorado area. [Client to provide: list of towns served]",
    placeholder: true,
  },
  {
    q: "What paint do you use?",
    a: "We use contractor-grade paint for everyday work and a premium line for custom homes and high-end finishes. Tommy can walk you through the options for your project.",
  },
  {
    q: "Do you work with builders and custom-home clients?",
    a: "Yes. New construction and custom homes are a big part of Tommy's work, inside and out.",
  },
  {
    q: "Are you licensed and insured?",
    a: "[Client to provide]",
    placeholder: true,
  },
  {
    q: "How soon can you start, and how long does a job take?",
    a: "[Client to provide: typical lead time and job length]",
    placeholder: true,
  },
  {
    q: "How do I get ready for painting day?",
    a: "[Client to provide: what homeowners should move or prepare]",
    placeholder: true,
  },
];
