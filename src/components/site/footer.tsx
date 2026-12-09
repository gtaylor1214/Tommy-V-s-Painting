// Adapted from the 21st.dev "Footer column" component (MVPBlocks), restyled with project tokens.
import Link from "next/link";
import { ClockIcon, MailIcon, MapPinIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { navLinks, services, site } from "@/lib/site";
import { SmsLink } from "./sms-link";
import { BrandStripe, Logo } from "./logo";

const contactInfo = [
  { icon: PhoneIcon, text: site.phoneDisplay, href: site.phoneHref },
  { icon: MessageSquareIcon, text: "Text us", href: "sms" },
  { icon: MailIcon, text: site.email, href: `mailto:${site.email}` },
  { icon: MapPinIcon, text: site.region },
  { icon: ClockIcon, text: site.hours },
];

export function Footer() {
  return (
    <footer className="mt-auto w-full bg-foreground text-white">
      <div className="container-site pt-16 pb-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div>
            <Logo onDark />
            <p className="mt-6 max-w-xs text-white/75">
              Interior and exterior painting for homes in the {site.region}. Owner-run by {site.owner}.
            </p>
            <BrandStripe className="mt-6" />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-2">
            <div>
              <h2 className="font-heading text-[16px] leading-6 font-semibold">Services</h2>
              <ul className="mt-4 space-y-1 text-small">
                {services.map((s) => (
                  <li key={s.key}>
                    <Link
                      href={`/services/#${s.key}`}
                      className="inline-flex min-h-11 items-center rounded-sm text-white/75 no-underline transition-colors hover:text-white md:min-h-8"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-[16px] leading-6 font-semibold">Company</h2>
              <ul className="mt-4 space-y-1 text-small">
                {[...navLinks.slice(1), { href: "/estimate/", label: "Get an estimate" }, { href: "/privacy/", label: "Privacy policy" }].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center rounded-sm text-white/75 no-underline transition-colors hover:text-white md:min-h-8"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-[16px] leading-6 font-semibold">Contact</h2>
              <ul className="mt-4 space-y-1 text-small">
                {contactInfo.map(({ icon: Icon, text, href }) => (
                  <li key={text}>
                    {href === "sms" ? (
                      <SmsLink className="inline-flex min-h-11 items-center gap-2 rounded-sm break-all text-white/75 no-underline transition-colors hover:text-white md:min-h-8">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                        {text}
                      </SmsLink>
                    ) : href ? (
                      <a
                        href={href}
                        className="inline-flex min-h-11 items-center gap-2 rounded-sm break-all text-white/75 no-underline transition-colors hover:text-white md:min-h-8"
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                        {text}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center gap-2 text-white/75 md:min-h-8">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                        {text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-small text-white/70 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            <Link href="/privacy/" className="rounded-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
