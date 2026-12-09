"use client";

// Adapted from the 21st.dev "Contact Form" component: header and contact details beside a
// validated form card with pending, success and error states. Extended with estimate fields.
import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2Icon, MailIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { services, site, smsHref } from "@/lib/site";

type Status = "idle" | "pending" | "success" | "error";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

const field =
  "h-12 rounded-[var(--radius-md)] border-border bg-background px-4 text-[16px] md:text-[16px] shadow-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25";
const label = "text-[15px] font-medium text-foreground";

export function EstimateForm({ defaultService }: { defaultService?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const pending = status === "pending";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    if (!ACCESS_KEY) {
      setErrorText(`Online requests aren't switched on yet. Please call or text ${site.phoneDisplay}.`);
      setStatus("error");
      return;
    }
    data.set("access_key", ACCESS_KEY);
    data.set("subject", `New estimate request from ${data.get("name") || "the website"}`);
    data.set("from_name", "Tommy V's Painting website");
    setStatus("pending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setErrorText(`Something went wrong sending your request. Please call or text ${site.phoneDisplay}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border bg-card p-8 text-center shadow-soft lg:p-12">
        <CheckCircle2Icon aria-hidden="true" className="size-12 text-accent-text" />
        <h2 className="text-h2">Thanks, your request is in</h2>
        <p className="max-w-md text-muted-foreground">
          Tommy will get back to you soon. If it&apos;s easier, you can also text photos of the project to{" "}
          <a href={smsHref("Hi Tommy, here are photos for my estimate request.")} className="font-medium text-accent-text underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate={false}
      data-status={status}
      className="flex flex-col gap-6 rounded-[var(--radius-card)] border bg-card p-6 shadow-soft sm:p-8"
      aria-describedby={`${id}-required`}
    >
      <p id={`${id}-required`} className="text-small text-muted-foreground">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-name`} className={label}>
            Name <span aria-hidden="true">*</span>
          </Label>
          <Input id={`${id}-name`} name="name" autoComplete="name" required className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-phone`} className={label}>
            Phone <span aria-hidden="true">*</span>
          </Label>
          <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-email`} className={label}>
          Email <span aria-hidden="true">*</span>
        </Label>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={field} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-address`} className={label}>
          Project address or neighborhood
        </Label>
        <Input id={`${id}-address`} name="project_location" autoComplete="street-address" className={field} placeholder="Street or neighborhood, town" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-service`} className={label}>
            Type of project <span aria-hidden="true">*</span>
          </Label>
          <select
            id={`${id}-service`}
            name="project_type"
            required
            defaultValue={defaultService ?? ""}
            className={cn(field, "w-full appearance-none border bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231F3442%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_16px_center] bg-no-repeat pr-12")}
          >
            <option value="" disabled>
              Choose one
            </option>
            {services.map((s) => (
              <option key={s.key} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Something else</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-timing`} className={label}>
            When would you like it done?
          </Label>
          <select
            id={`${id}-timing`}
            name="timing"
            defaultValue=""
            className={cn(field, "w-full appearance-none border bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231F3442%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_16px_center] bg-no-repeat pr-12")}
          >
            <option value="">Not sure yet</option>
            <option>As soon as possible</option>
            <option>In the next 1 to 3 months</option>
            <option>Later this year</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-message`} className={label}>
          Tell us about the project <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          className="min-h-36 rounded-[var(--radius-md)] border-border bg-background px-4 py-3 text-[16px] md:text-[16px] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25"
          placeholder="Rooms or areas, rough size, colors you have in mind, anything we should know."
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-source`} className={label}>
          How did you hear about us?
        </Label>
        <select
          id={`${id}-source`}
          name="heard_about_us"
          defaultValue=""
          className={cn(field, "w-full appearance-none border bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231F3442%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_16px_center] bg-no-repeat pr-12")}
        >
          <option value="">Choose one (optional)</option>
          <option>Friend, family or neighbor</option>
          <option>Google search</option>
          <option>Saw the truck or a yard sign</option>
          <option>Facebook or Nextdoor</option>
          <option>Worked with Tommy before</option>
          <option>Builder or contractor</option>
          <option>Something else</option>
        </select>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className={cn(label, "mb-3")}>Best way to reach you</legend>
        <div className="flex flex-wrap gap-3">
          {["Call", "Text", "Email"].map((m, i) => (
            <label
              key={m}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[15px] has-[:checked]:border-foreground has-[:checked]:bg-surface"
            >
              <input type="radio" name="contact_preference" value={m} defaultChecked={i === 0} className="size-4 accent-[#1F3442]" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-start gap-3 text-small text-muted-foreground">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-5 shrink-0 accent-[#1F3442]" />
        <span>
          I agree that Tommy V&apos;s Painting may contact me about this request. See our{" "}
          <Link href="/privacy/" className="font-medium text-accent-text underline underline-offset-4">
            privacy policy
          </Link>
          . <span aria-hidden="true">*</span>
        </span>
      </label>

      <div role="alert" aria-live="assertive" className="min-h-0 text-[15px] font-medium text-destructive empty:hidden">
        {status === "error" ? errorText : ""}
      </div>

      <button type="submit" disabled={pending} className={buttonVariants({ size: "lg", className: "w-full sm:w-fit" })}>
        {pending ? "Sending…" : "Send my estimate request"}
      </button>
    </form>
  );
}

export function ContactDetails() {
  return (
    <ul className="flex flex-col gap-4">
      <li>
        <a href={site.phoneHref} className="flex min-h-11 items-center gap-4 rounded-md no-underline">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <PhoneIcon aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-small text-muted-foreground">Call</span>
            <span className="font-heading text-[18px] font-semibold text-foreground">{site.phoneDisplay}</span>
          </span>
        </a>
      </li>
      <li>
        <a href={smsHref()} className="flex min-h-11 items-center gap-4 rounded-md no-underline">
          <span className="flex size-12 items-center justify-center rounded-full bg-surface text-accent-text">
            <MessageSquareIcon aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-small text-muted-foreground">Text photos of your project</span>
            <span className="font-heading text-[18px] font-semibold text-foreground">{site.phoneDisplay}</span>
          </span>
        </a>
      </li>
      <li>
        <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-4 rounded-md no-underline">
          <span className="flex size-12 items-center justify-center rounded-full bg-surface text-accent-text">
            <MailIcon aria-hidden="true" className="size-5" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-small text-muted-foreground">Email</span>
            <span className="font-heading text-[16px] font-semibold break-all text-foreground sm:text-[18px]">{site.email}</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
