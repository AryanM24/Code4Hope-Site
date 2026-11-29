"use client";

import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Shield, Scale, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

// Motion tokens shared by everything on this page.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type ListBlock = { type: "list"; items: string[] };
type ContactBlock = { type: "contact"; text: string; email: string };
type ContentBlock = string | ListBlock | ContactBlock;

interface Policy {
  id: string;
  title: string;
  category: string;
  lastUpdated: string;
  description: string;
  content: { sections: { title: string; content: ContentBlock[] }[] };
}

// Policy text. Wording here is legal copy: change the meaning only on purpose.
const legalPolicies: Policy[] = [
  {
    id: "privacy",
    title: "Privacy Policy",
    category: "Privacy",
    lastUpdated: "January 1, 2025",
    description: "What personal information we collect, how we use it, and how we protect it.",
    content: {
      sections: [
        {
          title: "1. Information We Collect",
          content: [
            "At Code4Hope, we collect information that you provide directly to us when you:",
            {
              type: "list",
              items: [
                "Register for our hackathons and events",
                "Subscribe to our newsletter",
                "Contact us through our website or social media",
                "Participate in our surveys or feedback forms",
              ],
            },
            "This may include your name, email address, school information, and any other information you choose to provide.",
          ],
        },
        {
          title: "2. How We Use Your Information",
          content: [
            "We use the information we collect to:",
            {
              type: "list",
              items: [
                "Organize and manage our hackathons and events",
                "Send you updates about upcoming events and opportunities",
                "Communicate with you about your participation in our programs",
                "Improve our services and develop new programs",
                "Comply with legal obligations",
              ],
            },
          ],
        },
        {
          title: "3. Information Sharing",
          content: [
            "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:",
            {
              type: "list",
              items: [
                "To our trusted partners who help us operate our events (subject to confidentiality agreements)",
                "When required by law or to protect our rights and safety",
                "In connection with a merger, acquisition, or sale of assets (with notice to you)",
              ],
            },
          ],
        },
        {
          title: "4. Data Security",
          content: [
            "We use appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.",
          ],
        },
        {
          title: "5. Your Rights",
          content: [
            "You have the right to:",
            {
              type: "list",
              items: [
                "Access, update, or delete your personal information",
                "Opt out of marketing communications",
                "Request information about how we use your data",
              ],
            },
            { type: "contact", text: "To exercise these rights, contact us at", email: "events@code4hope.net" },
          ],
        },
        {
          title: "6. Contact Us",
          content: [
            {
              type: "contact",
              text: "If you have questions about this Privacy Policy, contact us at",
              email: "events@code4hope.net",
            },
          ],
        },
      ],
    },
  },
  {
    id: "terms",
    title: "Terms of Service",
    category: "Terms",
    lastUpdated: "January 1, 2025",
    description: "The rules for using our website and taking part in our events.",
    content: {
      sections: [
        {
          title: "1. Acceptance of Terms",
          content: [
            "By accessing and using Code4Hope's website and participating in our events, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
          ],
        },
        {
          title: "2. Description of Service",
          content: [
            "Code4Hope is a not-for-profit organization that hosts hackathons and educational events for students. Our services include event organization, educational resources, and community building activities.",
          ],
        },
        {
          title: "3. User Conduct",
          content: [
            "When participating in our events or using our services, you agree to:",
            {
              type: "list",
              items: [
                "Behave respectfully and professionally toward all participants, organizers, and sponsors",
                "Follow all event rules and guidelines",
                "Not engage in harassment, discrimination, or inappropriate behavior",
                "Respect intellectual property rights",
                "Not disrupt or interfere with our events or services",
              ],
            },
            "We reserve the right to remove participants who violate these guidelines.",
          ],
        },
        {
          title: "4. Intellectual Property",
          content: [
            "Projects created during our hackathons remain the intellectual property of their creators. However, by participating, you grant Code4Hope permission to:",
            {
              type: "list",
              items: [
                "Display your project information for promotional purposes",
                "Use your project as an example in educational materials",
                "Share information about winning projects with sponsors and partners",
              ],
            },
          ],
        },
        {
          title: "5. Liability and Disclaimers",
          content: [
            "Code4Hope provides services \"as is\" without warranties of any kind. We are not liable for:",
            {
              type: "list",
              items: [
                "Technical issues or service interruptions",
                "Loss of data or projects",
                "Indirect or consequential damages",
                "Actions of other participants or third parties",
              ],
            },
          ],
        },
        {
          title: "6. Privacy",
          content: [
            "Please read our Privacy Policy to understand how we collect, use, and protect your information.",
          ],
        },
        {
          title: "7. Changes to Terms",
          content: [
            "We may update these Terms of Service from time to time. We will notify you of any material changes by posting the new terms on our website. Your continued use of our services after such changes constitutes acceptance of the new terms.",
          ],
        },
        {
          title: "8. Contact Information",
          content: [
            {
              type: "contact",
              text: "If you have questions about these Terms of Service, contact us at",
              email: "events@code4hope.net",
            },
          ],
        },
      ],
    },
  },
];

function blockText(block: ContentBlock) {
  if (typeof block === "string") return block;
  if (block.type === "list") return block.items.join(" ");
  return `${block.text} ${block.email}`;
}

function renderContent(block: ContentBlock) {
  if (typeof block === "string") return <p>{block}</p>;
  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {block.text}{" "}
      <a
        href={`mailto:${block.email}`}
        className="text-ink underline underline-offset-4 transition-colors duration-150 hover:text-brand-blue-deep"
      >
        {block.email}
      </a>
      .
    </p>
  );
}

// --- Policy card ---
function PolicyCard({ policy, onReadMore }: { policy: Policy; onReadMore: (policy: Policy) => void }) {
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
            <Button variant="secondary" size="sm" onClick={() => onReadMore(policy)}>
              Read the {policy.title}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- Policy modal: Escape closes, focus moves in and stays in, body scroll locks ---
function PolicyDetailModal({ policy, onClose }: { policy: Policy; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
        exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15, ease: EASE_OUT } }}
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 md:p-6">
          <div className="min-w-0 space-y-1">
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {policy.title}
            </h2>
            <p className="text-sm text-slate tabular-nums">Last updated {policy.lastUpdated}</p>
            <p id={descId} className="pt-1 text-sm text-slate md:text-base">
              {policy.description}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${policy.title}`}
            className="-mr-2 -mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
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
        </div>
      </motion.div>
    </motion.div>
  );
}

function LegalPageContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const policyCategories = useMemo(
    () => ["All", ...Array.from(new Set(legalPolicies.map((policy) => policy.category)))],
    []
  );

  const filteredPolicies = useMemo(() => {
    let result = legalPolicies;
    if (activeTab !== "All") {
      result = result.filter((policy) => policy.category === activeTab);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (policy) =>
          policy.title.toLowerCase().includes(query) ||
          policy.description.toLowerCase().includes(query) ||
          policy.content.sections.some(
            (section) =>
              section.title.toLowerCase().includes(query) ||
              section.content.some((block) => blockText(block).toLowerCase().includes(query))
          )
      );
    }
    return result;
  }, [activeTab, searchQuery]);

  // Handle URL-based modal opening (?policy=privacy)
  useEffect(() => {
    const policyId = searchParams.get("policy");
    if (policyId) {
      const policy = legalPolicies.find((p) => p.id === policyId);
      if (policy) setSelectedPolicy(policy);
    } else {
      setSelectedPolicy(null);
    }
  }, [searchParams]);

  const handleReadMore = (policy: Policy) => {
    const url = new URL(window.location.href);
    url.searchParams.set("policy", policy.id);
    window.history.pushState({}, "", url.toString());
    setSelectedPolicy(policy);
  };

  const handleCloseModal = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("policy");
    window.history.pushState({}, "", url.toString());
    setSelectedPolicy(null);
  };

  // Footer links point at /legal#privacy and /legal#terms. The cards render on the
  // client, so scroll to the anchor once they exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && legalPolicies.some((p) => p.id === id)) {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const policyId = new URLSearchParams(window.location.search).get("policy");
      setSelectedPolicy(policyId ? legalPolicies.find((p) => p.id === policyId) ?? null : null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const resetFilters = () => {
    setActiveTab("All");
    setSearchQuery("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {selectedPolicy && (
          <PolicyDetailModal key={selectedPolicy.id} policy={selectedPolicy} onClose={handleCloseModal} />
        )}
      </AnimatePresence>

      <div className="flex min-h-screen flex-col">
        <main className="flex-grow">
          {/* Page header */}
          <section className="pb-12 pt-20 md:pb-16 md:pt-24">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="container mx-auto max-w-3xl px-4 text-center"
            >
              <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
                Legal policies
              </h1>
              <p className="text-lg text-slate">
                How we handle your personal information, and the rules for using our site and taking part in our events.
              </p>
            </motion.div>
          </section>

          <section className="pb-20 md:pb-24">
            <div className="container mx-auto max-w-4xl px-4">
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter policies">
                  {policyCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveTab(category)}
                      aria-pressed={activeTab === category}
                      className={cn(
                        "h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep",
                        activeTab === category
                          ? "bg-primary text-primary-foreground"
                          : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink"
                      )}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <label htmlFor="policy-search" className="sr-only">
                    Search policies
                  </label>
                  <Search
                    aria-hidden
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
                  />
                  <input
                    id="policy-search"
                    type="search"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-9 w-full rounded-full border border-hairline bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
                  />
                </div>
              </div>

              {filteredPolicies.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
                  <h2 className="text-lg font-medium text-ink">No policies match that</h2>
                  <p className="mt-1 text-slate">Try a different search or filter.</p>
                  <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
                    Reset filters
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredPolicies.map((policy) => (
                    <PolicyCard key={policy.id} policy={policy} onReadMore={handleReadMore} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

export default function LegalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <LegalPageContent />
    </Suspense>
  );
}
