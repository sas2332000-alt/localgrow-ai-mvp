"use client";

import nextDynamic from "next/dynamic";

export const dynamic = "force-dynamic";

const studioclient = nextDynamic(() => import("./StudioClient"));

export default function Page() {
  return <StudioClient />;
}
