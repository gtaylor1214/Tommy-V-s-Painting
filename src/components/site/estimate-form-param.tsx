"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/lib/site";
import { EstimateForm } from "./estimate-form";

function WithParam() {
  const key = useSearchParams().get("service");
  const match = services.find((s) => s.key === key);
  return <EstimateForm key={match?.key ?? "none"} defaultService={match?.title} />;
}

export function EstimateFormFromUrl() {
  return (
    <Suspense fallback={<EstimateForm />}>
      <WithParam />
    </Suspense>
  );
}
