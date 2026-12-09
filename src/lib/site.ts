export const site = {
  name: "Tommy V's Painting",
  owner: "Tommy Vrielynck",
  url: "https://tommyvspainting.com",
  phoneDisplay: "303-717-6987",
  phoneHref: "tel:+13037176987",
  email: "tommyvrielynck@gmail.com",
  region: "Grand Junction, Colorado area",
  description:
    "House painting in the Grand Junction, Colorado area: interior, exterior, cabinets, decks and fences, remodels and new construction. Request a free estimate from Tommy V's Painting.",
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

export type ServiceKey = "interior" | "exterior" | "cabinets" | "decks-fences" | "remodels" | "new-construction";

export const services: {
  key: ServiceKey;
  title: string;
  short: string;
  body: string;
  points: string[];
}[] = [
  {
    key: "interior",
    title: "Interior painting",
    short: "Walls, ceilings, trim and doors, with careful prep and crisp, clean lines.",
    body: "Fresh paint makes a room feel new. We protect your floors and furniture, patch and prep the surfaces, and leave clean edges and a tidy home behind.",
    points: ["Walls and ceilings", "Trim, baseboards and doors", "Patching and surface prep", "Color changes and refreshes"],
  },
  {
    key: "exterior",
    title: "Exterior painting",
    short: "Siding, trim and fascia painted to stand up to high-desert sun and weather.",
    body: "Western Colorado sun, wind and dry air are hard on paint. A well-prepped exterior coat protects your home and gives it real curb appeal.",
    points: ["Siding and stucco", "Trim, fascia and soffits", "Scraping, caulking and prep", "Garage and entry doors"],
  },
  {
    key: "cabinets",
    title: "Cabinet painting",
    short: "A smooth, durable new finish for kitchen and bathroom cabinets.",
    body: "Painting cabinets is one of the biggest updates you can make to a kitchen or bath without a full remodel. Careful prep is what makes the finish last.",
    points: ["Kitchen cabinets", "Bathroom vanities", "Built-ins and shelving", "Doors and drawer fronts"],
  },
  {
    key: "decks-fences",
    title: "Decks, fences and sheds",
    short: "Paint or stain for decks, fences, sheds and other outdoor wood.",
    body: "Outdoor wood takes a beating in the high desert. A fresh coat of paint or stain keeps it looking good and protects it from sun and snow.",
    points: ["Deck boards and railings", "Fences and gates", "Sheds and outbuildings", "Paint or stain"],
  },
  {
    key: "remodels",
    title: "Remodel painting",
    short: "Painting that finishes your remodel: new drywall, doors, trim and touch-ups.",
    body: "Remodels come with details: new drywall, doors and trim that need to match. We fit into your project timeline so the whole space looks finished.",
    points: ["New and patched drywall", "Interior and exterior doors", "Trim and millwork", "Fits your contractor's schedule"],
  },
  {
    key: "new-construction",
    title: "New construction and custom homes",
    short: "Builder-ready painting for new homes and custom builds, inside and out.",
    body: "New construction is a big part of Tommy's work. Builders and custom-home clients get a painter who knows the schedule, works cleanly around other trades and finishes to a high standard.",
    points: ["Full interior and exterior packages", "Premium paint for custom homes", "Works around builder schedules", "Clean, consistent finishes"],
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
