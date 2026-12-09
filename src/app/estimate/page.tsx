import { ClockIcon, MapPinIcon } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ContactDetails } from "@/components/site/estimate-form";
import { EstimateFormFromUrl } from "@/components/site/estimate-form-param";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Get a Free Painting Estimate | Tommy V's Painting",
  description:
    "Request a free house painting estimate in the Grand Junction, CO area. Tell us about your interior, exterior, cabinet or deck project, or call or text 303-717-6987.",
  path: "/estimate/",
  og: "estimate",
});

export default function EstimatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Free estimate"
        title="Get a free estimate"
        intro="Tell us a little about your project and Tommy will be in touch. Prefer to talk? Call or text anytime."
      />
      <section className="pb-16 lg:pb-24" aria-label="Estimate request">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <ContactDetails />
            <ul className="flex flex-col gap-4 border-t pt-8 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPinIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-text" />
                <span>Serving the {site.region}.</span>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-text" />
                <span>
                  Hours:{" "}
                  <span className="rounded-full bg-surface px-2 py-0.5 font-heading text-[13px] font-semibold text-accent-text">
                    [Client to provide]
                  </span>
                </span>
              </li>
            </ul>
          </div>
          <EstimateFormFromUrl />
        </div>
      </section>
    </>
  );
}
