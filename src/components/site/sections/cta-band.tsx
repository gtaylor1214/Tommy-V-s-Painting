import Link from "next/link";
import { ArrowRightIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { SmsLink } from "../sms-link";
import { Sunburst } from "../sunburst";
import { Reveal } from "../reveal";

export function CtaBand({
  title = "Ready for a fresh coat?",
  body = "Tell us about your project and get a free estimate. Prefer to talk? Call or text us.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section-y" aria-labelledby="cta-title">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[var(--radius-image)] bg-primary px-6 py-16 text-center shadow-lift sm:px-12 lg:py-24">
          <Sunburst
            className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full"
            fill
            colors={["#F7C531", "#F5D42A", "#FBE36A", "#F5D42A"]}
            rays={16}
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 id="cta-title" className="text-h1 text-primary-foreground">
              {title}
            </h2>
            <p className="text-[19px] leading-[30px] text-primary-foreground/85">{body}</p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link href="/estimate/" className={buttonVariants({ variant: "navy", size: "lg" })}>
                Get a free estimate
                <ArrowRightIcon aria-hidden="true" className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
              </Link>
              <a href={site.phoneHref} className={buttonVariants({ variant: "outline", size: "lg", className: "border-foreground/30 bg-white/70 hover:bg-white" })}>
                <PhoneIcon aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <SmsLink className={buttonVariants({ variant: "outline", size: "lg", className: "border-foreground/30 bg-white/70 hover:bg-white" })}>
                <MessageSquareIcon aria-hidden="true" />
                Text us
              </SmsLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
