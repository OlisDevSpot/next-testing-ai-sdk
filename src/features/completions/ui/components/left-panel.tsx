"use client";

import React from "react";

export function LeftPanel({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="min-w-max h-full space-y-8 border-r p-4" {...props}>
      {children}
    </div>
  )
}
