// The policy text shown on /legal, plus helpers to search and render it.

export type ListBlock = { type: "list"; items: string[] };
export type ContactBlock = { type: "contact"; text: string; email: string };
export type ContentBlock = string | ListBlock | ContactBlock;

export interface Policy {
  id: string;
  title: string;
  category: string;
  lastUpdated: string;
  description: string;
  content: { sections: { title: string; content: ContentBlock[] }[] };
}

// Policy text. Wording here is legal copy: change the meaning only on purpose.
export const legalPolicies: Policy[] = [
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

export function blockText(block: ContentBlock) {
  if (typeof block === "string") return block;
  if (block.type === "list") return block.items.join(" ");
  return `${block.text} ${block.email}`;
}

export function renderContent(block: ContentBlock) {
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
