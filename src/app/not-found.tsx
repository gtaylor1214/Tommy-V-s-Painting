import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Sunburst } from "@/components/site/sunburst";

export const metadata = { title: { absolute: "Page Not Found | Tommy V's Painting" }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-site flex max-w-xl flex-col items-center gap-6 text-center">
        <Sunburst className="h-24 w-48" />
        <h1 className="text-h1">We couldn&apos;t find that page</h1>
        <p className="text-muted-foreground">The page may have moved. Head home or request a free estimate.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ variant: "outline" })}>Back to home</Link>
          <Link href="/estimate/" className={buttonVariants()}>Get a free estimate</Link>
        </div>
      </div>
    </section>
  );
}
