"use client";

import type React from "react";
import { Button } from "@/components/button-client";
import type { ButtonProps } from "@/components/ui/button";
import { setQueryParam } from "@/components/overlay";

// A button that sets one query parameter (for example ?event=<id>), which a
// dialog elsewhere on the page reads to open itself. Lets the card around it
// stay a server component.
export function QueryParamButton({
  param,
  value,
  children,
  ...props
}: { param: string; value: string; children: React.ReactNode } & Omit<ButtonProps, "onClick">) {
  return (
    <Button {...props} onClick={() => setQueryParam(param, value)}>
      {children}
    </Button>
  );
}
