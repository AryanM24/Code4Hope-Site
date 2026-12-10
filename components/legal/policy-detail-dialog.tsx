"use client";

import { DialogShell } from "@/components/dialog-shell";
import { renderContent, type Policy } from "@/lib/data/legal-policies";

// The policy dialog. Loaded on demand the first time a visitor opens a policy.
// Escape closes, focus moves in and stays in, body scroll locks.
export function PolicyDetailDialog({
  policy,
  exiting,
  onClose,
}: {
  policy: Policy;
  exiting: boolean;
  onClose: () => void;
}) {
  return (
    <DialogShell
      title={policy.title}
      meta={<p className="text-sm text-slate tabular-nums">Last updated {policy.lastUpdated}</p>}
      description={policy.description}
      closeLabel={`Close ${policy.title}`}
      width="max-w-3xl"
      exiting={exiting}
      onClose={onClose}
    >
      <div className="space-y-8 p-5 md:p-6">
        {policy.content.sections.map((section) => (
          <section key={section.title}>
            <h3 className="mb-3 text-lg font-semibold text-ink">{section.title}</h3>
            <div className="max-w-prose space-y-4 text-sm leading-relaxed text-slate md:text-base">
              {section.content.map((block, index) => (
                <div key={index}>{renderContent(block)}</div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </DialogShell>
  );
}
