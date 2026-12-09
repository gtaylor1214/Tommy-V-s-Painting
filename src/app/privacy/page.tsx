import { PageHeader } from "@/components/site/page-header";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy | Tommy V's Painting",
  description: "How Tommy V's Painting collects, uses and protects the information you share through this website.",
  path: "/privacy/",
});

const updated = "December 9, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy policy" intro={`Last updated ${updated}.`} />
      <section className="pb-16 lg:pb-24">
        <div className="container-site max-w-[760px] [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-h3 [&_li]:mt-2 [&_p]:mt-4 [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-muted-foreground">
          <p>
            This policy explains what information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through{" "}
            tommyvspainting.com, how we use it, and the choices you have.
          </p>

          <h2>Information you give us</h2>
          <p>When you request an estimate or contact us, we collect what you choose to share, such as:</p>
          <ul>
            <li>Your name, phone number and email address</li>
            <li>The address or area of your project</li>
            <li>Details about the project and how you&apos;d like us to reach you</li>
          </ul>
          <p>If you call, text or email us, we receive your phone number or email address and the content of your message.</p>

          <h2>How we use it</h2>
          <p>We use your information only to respond to you, prepare your estimate, schedule and complete your project, and keep basic records of our work. We do not sell or rent your personal information, and we do not use it for unrelated marketing.</p>

          <h2>Service providers</h2>
          <p>
            Our estimate form is delivered to us by Web3Forms, a form processing service, which passes your submission to our
            email. Our website is hosted by Cloudflare, which may process technical data such as your IP address to deliver
            and protect the site. These providers handle data under their own privacy policies.
          </p>

          <h2>Cookies and analytics</h2>
          <p>This website does not currently use advertising cookies or tracking analytics. If we add analytics in the future, we will update this policy to describe it.</p>

          <h2>How long we keep it</h2>
          <p>We keep estimate requests and project records only as long as we need them to serve you and for normal business and tax records.</p>

          <h2>Your choices</h2>
          <p>You can ask us to see, correct or delete the personal information we hold about you. Contact us using the details below.</p>

          <h2>Children</h2>
          <p>This website is meant for adults arranging painting work. We do not knowingly collect information from children under 13.</p>

          <h2>Contact us</h2>
          <p>
            {site.name}
            <br />
            Phone: <a className="text-accent-text underline underline-offset-4" href={site.phoneHref}>{site.phoneDisplay}</a>
            <br />
            Email: <a className="text-accent-text underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
