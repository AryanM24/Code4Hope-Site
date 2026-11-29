import { Suspense } from "react";
import { Scale, Shield } from "lucide-react";
import { PolicyFilter } from "@/components/legal/policy-filter";
import { PolicyModal } from "@/components/legal/policy-modal";
import { QueryParamButton } from "@/components/query-param-button";
import { blockText, legalPolicies, type Policy } from "@/lib/data/legal-policies";

// Rendered on the server: the policy cards are in the HTML, so /legal#privacy
// and /legal#terms land on them natively. The filter and the dialog
// (?policy=<id>, loaded on demand) are the only client code.

// --- Policy card ---
function PolicyCard({ policy }: { policy: Policy }) {
  const Icon = policy.id === "privacy" ? Shield : Scale;

  return (
    <article
      id={policy.id}
      aria-labelledby={`${policy.id}-title`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-hairline bg-canvas transition-colors duration-150 hover:border-stone"
    >
      <div className="flex flex-col md:flex-row">
        <div className="flex h-40 w-full flex-shrink-0 items-center justify-center bg-surface md:h-auto md:w-52">
          <Icon aria-hidden size={48} strokeWidth={1.5} className="text-slate" />
        </div>
        <div className="flex flex-grow flex-col gap-4 p-5 md:p-6">
          <div className="space-y-1">
            <h2 id={`${policy.id}-title`} className="text-lg font-semibold text-ink md:text-xl">
              {policy.title}
            </h2>
            <p className="text-sm text-slate tabular-nums">Last updated {policy.lastUpdated}</p>
          </div>
          <p className="text-sm leading-relaxed text-slate">{policy.description}</p>
          <div className="mt-auto">
            <QueryParamButton param="policy" value={policy.id} variant="secondary" size="sm">
              Read the {policy.title}
            </QueryParamButton>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LegalPage() {
  return (
    <>
      <Suspense fallback={null}>
        <PolicyModal />
      </Suspense>

      <div className="flex min-h-screen flex-col">
        <main className="flex-grow">
          {/* Page header */}
          <section className="pb-12 pt-20 md:pb-16 md:pt-24">
            <div className="container mx-auto max-w-3xl px-4 text-center">
              <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
                Legal policies
              </h1>
              <p className="text-lg text-slate">
                How we handle your personal information, and the rules for using our site and taking part in our events.
              </p>
            </div>
          </section>

          <section className="pb-20 md:pb-24">
            <div className="container mx-auto max-w-4xl px-4">
              <PolicyFilter
                policies={legalPolicies.map((policy) => ({
                  id: policy.id,
                  category: policy.category,
                  searchText: [
                    policy.title,
                    policy.description,
                    ...policy.content.sections.flatMap((section) => [
                      section.title,
                      ...section.content.map(blockText),
                    ]),
                  ]
                    .join(" ")
                    .toLowerCase(),
                }))}
                cards={Object.fromEntries(
                  legalPolicies.map((policy) => [policy.id, <PolicyCard key={policy.id} policy={policy} />])
                )}
              />
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
