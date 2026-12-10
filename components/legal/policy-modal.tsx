"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { usePresence, setQueryParam } from "@/components/overlay";
import { legalPolicies } from "@/lib/data/legal-policies";

// The dialog's code is only fetched when a visitor opens a policy.
const PolicyDetailDialog = dynamic(() => import("./policy-detail-dialog").then((module) => module.PolicyDetailDialog), { ssr: false });

// Shows the policy dialog for ?policy=<id>. Renders nothing in the server HTML;
// the dialog is a fixed overlay, so the page never shifts when it opens.
export function PolicyModal() {
  const searchParams = useSearchParams();
  const policyId = searchParams.get("policy");
  const selected = (policyId && legalPolicies.find((p) => p.id === policyId)) || null;
  const { item, exiting } = usePresence(selected);

  const close = useCallback(() => setQueryParam("policy", null), []);

  if (!item) return null;
  return <PolicyDetailDialog key={item.id} policy={item} exiting={exiting} onClose={close} />;
}
