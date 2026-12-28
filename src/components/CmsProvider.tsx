"use client";

import React, { createContext, useContext } from "react";
import type { CmsBundle } from "@/lib/cmsTypes";

const CmsContext = createContext<CmsBundle | null>(null);

export function CmsProvider({
  initialData,
  children,
}: {
  initialData: CmsBundle;
  children: React.ReactNode;
}) {
  return <CmsContext.Provider value={initialData}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsBundle {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used within CmsProvider");
  }
  return ctx;
}
