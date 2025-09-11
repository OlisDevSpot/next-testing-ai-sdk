"use client";

import React from "react";

import { SectionTitle } from "./section-title";

export function LeftPanel({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="min-w-max h-full space-y-8 border-r p-4" {...props}>
      <SectionTitle />
      {children}
    </div>
  )
}
