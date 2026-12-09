"use client";

// Adapted from the 21st.dev "Accordion" component by wensity (built on Base UI).
// Trimmed to the FAQ variant and restyled with the project tokens.
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  className,
  children,
  defaultValue,
  multiple = false,
}: {
  className?: string;
  children: React.ReactNode;
  defaultValue?: string[];
  multiple?: boolean;
}) {
  return (
    <BaseAccordion.Root
      multiple={multiple}
      defaultValue={defaultValue}
      keepMounted
      className={cn("flex flex-col divide-y divide-border border-y", className)}
    >
      {children}
    </BaseAccordion.Root>
  );
}

export function AccordionItem({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) {
  return (
    <BaseAccordion.Item value={value} className={className}>
      {children}
    </BaseAccordion.Item>
  );
}

export function AccordionTrigger({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <BaseAccordion.Header className="flex">
      <BaseAccordion.Trigger
        className={cn(
          "group/trigger flex min-h-16 w-full flex-1 items-center justify-between gap-4 rounded-sm py-5 text-left",
          "font-heading text-[18px] leading-7 font-semibold text-foreground transition-colors duration-150 hover:text-accent-text",
          className,
        )}
      >
        <span className="flex-1">{children}</span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-foreground",
            "transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
            "group-data-[panel-open]/trigger:rotate-180 group-data-[panel-open]/trigger:bg-primary",
          )}
        >
          <ChevronDownIcon className="size-5" />
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <BaseAccordion.Panel
      keepMounted
      className={cn(
        "h-[var(--accordion-panel-height)] overflow-hidden",
        "transition-[height,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
        "data-[starting-style]:h-0 data-[starting-style]:opacity-0",
        "data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-200",
      )}
    >
      <div className={cn("max-w-3xl pb-6 text-muted-foreground", className)}>{children}</div>
    </BaseAccordion.Panel>
  );
}
