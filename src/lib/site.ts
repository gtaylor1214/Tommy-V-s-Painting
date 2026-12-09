export const site = {
  name: "Tommy V's Painting",
  owner: "Tommy Vrielynck",
  url: "https://tommyvspainting.com",
  phoneDisplay: "303-717-6987",
  phoneHref: "tel:+13037176987",
  email: "tommyvrielynck@gmail.com",
  region: "Boulder, Colorado area",
  description:
    "Interior and exterior house painting in the Boulder, Colorado area. Repaints, cabinets, decks, doors and new construction. Request a free estimate from Tommy V's Painting.",
};

export function smsHref(body = "Hi Tommy, I'd like an estimate for a painting project.") {
  return `sms:+13037176987?&body=${encodeURIComponent(body)}`;
}

export const navLinks = [
  { href: "/services/", label: "Services" },
  { href: "/our-work/", label: "Our Work" },
  { href: "/about/", label: "About Tommy" },
  { href: "/faq/", label: "FAQ" },
];

export type ServiceKey = "repaints" | "remodel" | "new-construction" | "sheds-decks";

export const services: {
  key: ServiceKey;
  title: string;
  short: string;
  body: string;
  points: string[];
}[] = [
  {
    key: "repaints",
    title: "Interior and exterior repaints",
    short:
      "Fresh color inside and out for the home you already love, with careful prep and clean lines.",
    body: "Colorado sun and dry air are hard on paint. A repaint protects your siding and trim and makes rooms feel new again. We handle the prep, protect your floors and furniture, and leave the place clean.",
    points: [
      "Interior walls, ceilings and trim",
      "Exterior siding, trim and fascia",
      "Surface prep, patching and caulking",
      "Color changes and refreshes",
    ],
  },
  {
    key: "remodel",
    title: "Remodel painting",
    short:
      "Cabinets, decks, doors and rooms that need a new look as part of a remodel or refresh.",
    body: "Remodels come with details: cabinet doors, new drywall, doors and trim that need to match. We fit into your project timeline and finish the painting so the whole space looks complete.",
    points: [
      "Kitchen and bathroom cabinets",
      "Interior and exterior doors",
      "Decks and railings",
      "New drywall and patched areas",
    ],
  },
  {
    key: "new-construction",
    title: "Custom homes and new construction",
    short:
      "Builder-ready painting for new homes and custom builds, inside and out.",
    body: "New construction is a big part of Tommy's work. Builders and custom-home clients get a painter who knows the schedule, works cleanly around other trades, and finishes to a high standard.",
    points: [
      "Full interior and exterior packages",
      "Premium paint for custom homes",
      "Works around builder schedules",
      "Clean, consistent finishes",
    ],
  },
  {
    key: "sheds-decks",
    title: "Sheds and decks",
    short:
      "Stain or paint for sheds, decks and outdoor structures that face the Colorado weather.",
    body: "Outdoor wood takes a beating at altitude. A fresh coat of paint or stain on your shed or deck keeps it looking good and protects it from sun and snow.",
    points: ["Sheds and outbuildings", "Deck boards and railings", "Fences and gates", "Paint or stain"],
  },
];

export const processSteps = [
  {
    title: "Tell us about your project",
    body: "Send the estimate form, call or text. A few photos help a lot.",
  },
  {
    title: "We take a look",
    body: "Tommy reviews the space with you so the estimate covers what you actually need.",
  },
  {
    title: "Get your estimate",
    body: "You get a clear price and plan for the work before anything starts.",
  },
  {
    title: "We paint and clean up",
    body: "Careful prep, a clean finish, and your home left tidy when we're done.",
  },
];
