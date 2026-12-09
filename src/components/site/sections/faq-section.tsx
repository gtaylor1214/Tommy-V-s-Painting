import Link from "next/link";
import { faqs } from "@/lib/faq";
import { FaqList } from "../faq-list";
import { SectionHeading } from "../section-heading";
import { site } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="section-y bg-surface" aria-labelledby="faq-title">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions homeowners ask"
          intro={
            <p>
              Don&apos;t see yours? Call or text{" "}
              <a href={site.phoneHref} className="font-medium text-accent-text underline underline-offset-4">
                {site.phoneDisplay}
              </a>{" "}
              or see the{" "}
              <Link href="/faq/" className="font-medium text-accent-text underline underline-offset-4">
                full FAQ
              </Link>
              .
            </p>
          }
        />
        <FaqList items={faqs.slice(0, 5)} />
      </div>
    </section>
  );
}
