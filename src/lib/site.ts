export const site = {
  name: "Tommy V's Painting",
  owner: "Tommy Vrielynck",
  url: "https://tommyvspainting.com",
  phoneDisplay: "303-717-6987",
  phoneHref: "tel:+13037176987",
  email: "tommyvrielynck@gmail.com",
  region: "Grand Junction, Colorado area",
  hours: "Mon to Fri, 8 AM to 5 PM",
  description:
    "Interior and exterior house repaints in the Grand Junction, Colorado area, plus cabinets, custom homes, decks, sheds and more. Request a free estimate from Tommy V's Painting.",
};

export function smsHref(body = "Hello, I'm interested in a quote for a painting project.") {
  return `sms:+13037176987?&body=${encodeURIComponent(body)}`;
}

/** Prefilled text message for general "Text us" links, by page. Service pages use each service's own message. */
export const pageSms: Record<string, string> = {
  "/": "Hello, I'm interested in a quote for a painting project.",
  "/services/": "Hello, I'm interested in a painting quote. The job is: ",
  "/our-work/": "Hello, I saw your work on the website and I'd like a painting quote.",
  "/about/": "Hello, I'd like to talk about a painting project.",
  "/faq/": "Hello, I have a question about a painting project.",
  "/estimate/": "Hello, I'm sending photos for my estimate request.",
  "/hello/": "Hello, I saw your truck and I'd like a painting quote.",
};

export function smsForPath(pathname: string | null) {
  const path = pathname ? (pathname.endsWith("/") ? pathname : `${pathname}/`) : "/";
  return smsHref(pageSms[path] ?? pageSms["/"]);
}

export const navLinks = [
  { href: "/services/", label: "Services" },
  { href: "/our-work/", label: "Our Work" },
  { href: "/about/", label: "About Us" },
  { href: "/faq/", label: "FAQ" },
];

export type ServiceKey =
  | "interior"
  | "exterior"
  | "cabinets"
  | "new-construction"
  | "remodels"
  | "decks-fences"
  | "small-jobs";

/** focus = residential repaints, the work the business wants more of. The rest are offered too. */
export const services: {
  key: ServiceKey;
  title: string;
  tier: "focus" | "more";
  short: string;
  body: string;
  points: string[];
  /** Prefilled text message for this service's "Text us" buttons */
  sms: string;
}[] = [
  {
    key: "interior",
    title: "Interior repaints",
    tier: "focus",
    short: "One room or the whole house. Walls, ceilings, trim and doors, with sharp lines and furniture put back where it was.",
    body: "Repainting a home people live in is different from painting a new build, so we work like guests: floors covered, furniture moved and protected, nail holes and cracks patched, and the place picked up at the end of every day. You get clean lines where the wall meets the ceiling and trim that looks brand new.",
    points: ["Walls, ceilings and accent walls", "Trim, baseboards and doors", "Patching, sanding and caulking", "Color changes and whole-house refreshes"],
    sms: "Hello, I'm interested in a quote for interior painting.",
  },
  {
    key: "exterior",
    title: "Exterior repaints",
    tier: "focus",
    short: "Siding, stucco, trim and fascia, properly prepped so the new paint holds up to Grand Junction sun.",
    body: "High-desert sun, wind and big temperature swings are hard on paint. A repaint only lasts if the prep is right, so we wash, scrape, sand, caulk and prime before the first coat goes on. The result protects your house and makes it look cared for from the street.",
    points: ["Siding and stucco", "Trim, fascia and soffits", "Scraping, caulking and priming", "Front doors, garage doors and shutters"],
    sms: "Hello, I'm interested in a quote for exterior painting (siding, stucco or trim).",
  },
  {
    key: "cabinets",
    title: "Cabinet painting",
    tier: "more",
    short: "A smooth, hard-wearing finish for kitchen and bath cabinets, without a remodel price.",
    body: "Painted cabinets can change a kitchen more than almost anything else for the money. Doors and drawer fronts are cleaned, degreased, sanded and primed so the finish stays smooth and doesn't chip.",
    points: ["Kitchen cabinets", "Bathroom vanities", "Built-ins and shelving", "Doors and drawer fronts"],
    sms: "Hello, I'm interested in a quote for painting my cabinets.",
  },
  {
    key: "new-construction",
    title: "Custom homes and new builds",
    tier: "more",
    short: "Full interior and exterior painting for custom homes and new construction, on the builder's schedule.",
    body: "Custom homes and new builds are where we've built our standards, and it shows in the details. Builders and homeowners get someone who keeps to the schedule, works cleanly around the other trades and finishes to a high standard.",
    points: ["Interior and exterior packages", "High-end finishes for custom homes", "Works around builder schedules", "Clean, consistent results"],
    sms: "Hello, I'm interested in a quote for painting a custom home or new build.",
  },
  {
    key: "remodels",
    title: "Remodel painting",
    tier: "more",
    short: "New drywall, doors and trim painted to match, so the remodel actually looks finished.",
    body: "Remodels leave new drywall, new doors and new trim that all need to match the rest of the house. We fit into your contractor's timeline and blend old and new.",
    points: ["New and patched drywall", "Interior and exterior doors", "Trim and millwork", "Fits your contractor's schedule"],
    sms: "Hello, I'm interested in a quote for painting after a remodel.",
  },
  {
    key: "decks-fences",
    title: "Decks, sheds, fences and more",
    tier: "more",
    short: "Paint or stain for decks, sheds, fences, pergolas and other outdoor wood.",
    body: "Outdoor wood takes a beating out here. A fresh coat of paint or stain protects it from sun and snow and makes the whole yard look sharper.",
    points: ["Deck boards and railings", "Sheds and outbuildings", "Fences, gates and pergolas", "Paint or stain"],
    sms: "Hello, I'm interested in a quote for painting or staining a deck, shed or fence.",
  },
  {
    key: "small-jobs",
    title: "Small jobs and touch-ups",
    tier: "more",
    short: "A front door, a garage door, a hallway or touch-ups before you sell. Small jobs are welcome.",
    body: "Not every project is a whole house. If you need a front door refreshed, railings repainted, one room done or the place touched up before listing it, give us a call.",
    points: ["Front and garage doors", "Railings and handrails", "Single rooms and hallways", "Touch-ups before you sell"],
    sms: "Hello, I have a small painting job I'd like a quote on.",
  },
];

export const processSteps = [
  {
    title: "Tell us about your project",
    body: "Send the estimate form, call or text. A few photos help a lot.",
  },
  {
    title: "We take a look",
    body: "We look at the space with you so the estimate covers what you actually need.",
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
