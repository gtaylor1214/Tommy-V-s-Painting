import Link from "next/link";
import { ArrowRightIcon, CheckIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LogoMark, BrandStripe } from "@/components/site/logo";
import { Sunburst } from "@/components/site/sunburst";
import { pageMeta } from "@/lib/seo";
import { services, site, smsHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Thanks for Scanning | Tommy V's Painting",
  description: "Get a free house painting estimate from Tommy V's Painting in the Grand Junction, Colorado area.",
  path: "/hello/",
  noindex: true,
});

export default function HelloPage() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16">
      <div className="container-site relative max-w-[560px]">
        <div className="relative overflow-hidden rounded-[var(--radius-image)] bg-primary px-6 pt-12 pb-8 text-center shadow-lift">
          <Sunburst fill className="pointer-events-none absolute inset-0 h-full w-full" colors={["#F7C531", "#F5D42A", "#FBE36A", "#F5D42A"]} rays={14} />
          <div className="relative flex flex-col items-center gap-4">
            <LogoMark className="size-20 shadow-lift" />
            <h1 className="text-h1 text-primary-foreground">Thanks for scanning!</h1>
            <p className="text-[19px] leading-[30px] text-primary-foreground/85">
              Tommy V&apos;s Painting: house painting for the {site.region}.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/estimate/" className={buttonVariants({ size: "lg", className: "h-16 text-[19px]" })}>
            Get a free estimate
            <ArrowRightIcon aria-hidden="true" />
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a href={site.phoneHref} className={buttonVariants({ size: "lg", variant: "navy" })}>
              <PhoneIcon aria-hidden="true" /> Call
            </a>
            <a href={smsHref("Hi Tommy, I saw your truck and I'd like an estimate.")} className={buttonVariants({ size: "lg", variant: "outline" })}>
              <MessageSquareIcon aria-hidden="true" /> Text
            </a>
          </div>
          <p className="text-center text-small text-muted-foreground">{site.phoneDisplay}</p>
        </div>
        <div className="mt-8 rounded-[var(--radius-card)] border bg-surface p-6">
          <h2 className="text-h3">What we paint</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {services.map((s) => (
              <li key={s.key} className="flex items-start gap-3">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary">
                  <CheckIcon aria-hidden="true" className="size-3.5 text-primary-foreground" strokeWidth={3} />
                </span>
                {s.title}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4">
          <BrandStripe />
          <Link href="/" className="font-heading text-[15px] font-semibold text-accent-text underline underline-offset-4">
            Visit our full website
          </Link>
        </div>
      </div>
    </section>
  );
}
