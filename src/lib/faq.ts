export type Faq = { q: string; a: string; placeholder?: boolean };

/** Answers marked placeholder are waiting on Tommy and are left out of the FAQ schema. */
export const faqs: Faq[] = [
  {
    q: "Do you give free estimates?",
    a: "Yes. Fill out the estimate form, call or text 303-717-6987, and Tommy will get back to you to talk through your project.",
  },
  {
    q: "What kinds of painting do you do?",
    a: "Mostly interior and exterior repaints of homes people live in. Tommy also paints custom homes and new builds, cabinets, remodels, decks, sheds and fences, and small jobs like front doors, railings and touch-ups.",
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
    a: "Yes. Repaints are the main focus, but Tommy does excellent work on custom homes and new construction too, inside and out.",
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
    q: "Do you take on small jobs?",
    a: "Yes. A front door, a garage door, one room or touch-ups before you sell are all worth a call or text.",
  },
  {
    q: "Do you paint commercial buildings?",
    a: "[Client to provide: whether Tommy takes commercial work]",
    placeholder: true,
  },
  {
    q: "How do I get ready for painting day?",
    a: "[Client to provide: what homeowners should move or prepare]",
    placeholder: true,
  },
];
