import { PageHeader } from "@/components/site/page-header";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand } from "@/components/site/sections/cta-band";
import { faqs } from "@/lib/faq";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "House Painting FAQ | Tommy V's Painting, Grand Junction",
  description:
    "Answers to common questions about house painting with Tommy V's Painting: free estimates, services, paint, service area and getting ready for painting day.",
  path: "/faq/",
  og: "faq",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs
    .filter((f) => !f.placeholder)
    .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro={
          <p>
            Quick answers about working with Tommy V&apos;s Painting. Still wondering about something? Call or text{" "}
            <a href={site.phoneHref} className="font-medium text-accent-text underline underline-offset-4">
              {site.phoneDisplay}
            </a>
            .
          </p>
        }
      />
      <section className="pb-16 lg:pb-24" aria-label="Questions and answers">
        <div className="container-site max-w-[880px]">
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
