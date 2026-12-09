"use client";

import { usePathname } from "next/navigation";
import { smsForPath } from "@/lib/site";

/** An sms: link whose prefilled message matches the page it's on. */
export function SmsLink(props: Omit<React.ComponentProps<"a">, "href">) {
  const pathname = usePathname();
  return <a href={smsForPath(pathname)} {...props} />;
}
