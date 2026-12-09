import { Hero } from "@/components/site/sections/hero";
import { ServicesTicker } from "@/components/site/sections/services-ticker";
import { TrustStrip } from "@/components/site/sections/trust-strip";
import { ServicesGrid } from "@/components/site/sections/services-grid";
import { Process } from "@/components/site/sections/process";
import { WorkPreview } from "@/components/site/sections/work-preview";
import { AboutPreview } from "@/components/site/sections/about-preview";
import { Reviews } from "@/components/site/sections/reviews";
import { FaqSection } from "@/components/site/sections/faq-section";
import { CtaBand } from "@/components/site/sections/cta-band";
import { JsonLd } from "@/components/site/json-ld";
import { pageMeta } from "@/lib/seo";
import { services, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Grand Junction House Painting | Tommy V's Painting",
  description:
    "Interior and exterior house repaints in Grand Junction, CO, plus cabinets, custom homes, decks and sheds. Call, text or request a free estimate.",
  path: "/",
  og: "home",
});

const business = {
  "@context": "https://schema.org",
  "@type": "HousePainter",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: `${site.url}/`,
  telephone: "+1-303-717-6987",
  email: site.email,
  logo: `${site.url}/brand/logo-mark.png`,
  image: `${site.url}/og/home.jpg`,
  founder: { "@type": "Person", name: site.owner },
  address: { "@type": "PostalAddress", addressRegion: "CO", addressCountry: "US" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: { "@type": "City", name: "Grand Junction", containedInPlace: { "@type": "State", name: "Colorado" } },
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={business} />
      <Hero />
      <ServicesTicker />
      <TrustStrip />
      <ServicesGrid />
      <Reviews />
      <WorkPreview />
      <Process />
      <AboutPreview />
      <FaqSection />
      <CtaBand />
    </>
  );
}
