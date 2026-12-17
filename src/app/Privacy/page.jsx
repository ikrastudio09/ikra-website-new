"use client";

// app/PrivacyPolicy/page.jsx
// Requires: tailwindcss, lucide-react  (npm i lucide-react)

import { useState } from "react";
import Link from "next/link";
import { Barlow, Montserrat } from "next/font/google";
import {
  Database,
  Eye,
  Cookie,
  Share2,
  Lock,
  Shield,
  Globe,
  FileText,
  UserX,
  AlertCircle,
  Bell,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
  variable: "--font-montserrat",
});

// Section 11 promises a 'Last Updated' date. Set it here, e.g. "17 December 2026".
// Leave empty to hide it from the hero.
const LAST_UPDATED = "";

const sections = [
  {
    id: 1,
    title: "Information We Collect",
    icon: <Database className="w-5 h-5" />,
    content: [
      "We may collect the following types of information:",
      "",
      "a) Personal Information:",
      "• Name",
      "• Email address",
      "• Phone number",
      "• Business or project details shared via contact forms, email, or communication channels",
      "",
      "b) Non-Personal Information:",
      "• Browser type and device information",
      "• IP address",
      "• Pages visited and interaction data",
      "• Cookies and usage analytics",
    ],
  },
  {
    id: 2,
    title: "How We Use Your Information",
    icon: <Eye className="w-5 h-5" />,
    content: [
      "The information we collect may be used to:",
      "",
      "• Respond to inquiries and provide requested services",
      "• Communicate regarding projects, updates, or support",
      "• Improve our website, services, and user experience",
      "• Send relevant updates or promotional communication (only when appropriate)",
      "",
      "We do not sell or rent your personal information to third parties under any circumstances.",
    ],
  },
  {
    id: 3,
    title: "Cookies & Tracking Technologies",
    icon: <Cookie className="w-5 h-5" />,
    content: [
      "Our website may use cookies and similar technologies to:",
      "",
      "• Analyze website traffic and performance",
      "• Understand user behavior and preferences",
      "• Enhance your browsing experience",
      "",
      "You can choose to disable cookies through your browser settings, though some features may not function properly without them.",
      "",
      "We use industry-standard analytics tools to better understand how visitors interact with our website.",
    ],
  },
  {
    id: 4,
    title: "Data Sharing & Third Parties",
    icon: <Share2 className="w-5 h-5" />,
    content: [
      "We may share limited information with trusted third-party tools or services only when necessary for:",
      "",
      "• Website hosting and infrastructure",
      "• Analytics and performance monitoring",
      "• Project execution and delivery",
      "• Payment processing (if applicable)",
      "",
      "These third parties are contractually required to maintain confidentiality and comply with applicable data protection laws.",
      "",
      "We carefully vet all third-party services to ensure they meet our privacy and security standards.",
    ],
  },
  {
    id: 5,
    title: "Data Security",
    icon: <Lock className="w-5 h-5" />,
    content: [
      "We implement reasonable and industry-standard security measures to protect your information from unauthorized access, misuse, alteration, or disclosure.",
      "",
      "Security measures include:",
      "• Encrypted data transmission (SSL/TLS)",
      "• Secure server infrastructure",
      "• Access controls and authentication",
      "• Regular security audits and updates",
      "",
      "However, no online transmission or storage method is completely secure, and we cannot guarantee absolute security. We continuously monitor and improve our security practices.",
    ],
  },
  {
    id: 6,
    title: "Client Confidentiality",
    icon: <Shield className="w-5 h-5" />,
    content: [
      "All project-related information, business details, and proprietary data shared with iKRA Studio is treated as strictly confidential.",
      "",
      "This information is used solely for:",
      "• Project planning and execution",
      "• Internal team coordination",
      "• Delivering agreed-upon services",
      "",
      "We will not disclose, share, or showcase any confidential project information without your explicit written permission.",
      "",
      "Non-disclosure agreements (NDAs) can be signed upon request for additional protection.",
    ],
  },
  {
    id: 7,
    title: "Third-Party Links",
    icon: <Globe className="w-5 h-5" />,
    content: [
      "Our website may contain links to third-party websites, tools, or resources for your convenience.",
      "",
      "iKRA Studio is not responsible for:",
      "• The privacy practices of external sites",
      "• The content or accuracy of third-party websites",
      "• Data collected by external platforms",
      "",
      "We strongly encourage you to review the privacy policies of any third-party websites you visit through our links.",
      "",
      "Links to external sites do not imply endorsement or responsibility for their practices.",
    ],
  },
  {
    id: 8,
    title: "Your Rights",
    icon: <FileText className="w-5 h-5" />,
    content: [
      "You have the following rights regarding your personal information:",
      "",
      "• Access: Request a copy of the personal data we hold about you",
      "• Correction: Request correction of inaccurate or incomplete data",
      "• Deletion: Request deletion of your personal data (subject to legal obligations)",
      "• Withdrawal: Withdraw consent for marketing communications at any time",
      "• Portability: Request transfer of your data in a structured format",
      "",
      "To exercise any of these rights, please contact us using the information provided at the end of this policy.",
      "",
      "We will respond to your request within a reasonable timeframe, typically within 30 days.",
    ],
  },
  {
    id: 9,
    title: "Children's Privacy",
    icon: <UserX className="w-5 h-5" />,
    content: [
      "Our services and website are not intended for individuals under the age of 13.",
      "",
      "We do not knowingly collect, use, or store personal information from minors without parental consent.",
      "",
      "If we become aware that we have inadvertently collected personal information from a child under 13, we will take immediate steps to delete such information from our records.",
      "",
      "Parents or guardians who believe their child has provided us with personal information should contact us immediately.",
    ],
  },
  {
    id: 10,
    title: "Data Retention",
    icon: <AlertCircle className="w-5 h-5" />,
    content: [
      "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy.",
      "",
      "Retention periods depend on:",
      "• The nature of the information collected",
      "• Legal and regulatory requirements",
      "• Business and operational needs",
      "• Project completion and warranty periods",
      "",
      "Once the retention period expires or you request deletion, we will securely delete or anonymize your personal data.",
      "",
      "Certain information may be retained for legal compliance or dispute resolution purposes.",
    ],
  },
  {
    id: 11,
    title: "Changes to This Policy",
    icon: <Bell className="w-5 h-5" />,
    content: [
      "iKRA Studio reserves the right to update, modify, or revise this Privacy Policy at any time to reflect changes in our practices, technology, legal requirements, or business operations.",
      "",
      "Any changes will be:",
      "• Posted on this page with an updated 'Last Updated' date",
      "• Effective immediately upon posting",
      "• Communicated via email for significant changes (where applicable)",
      "",
      "Your continued use of our website or services following any changes constitutes acceptance of the updated Privacy Policy.",
      "",
      "We encourage you to review this policy periodically to stay informed about how we protect your information.",
    ],
  },
];

// Splits "Access: Request a copy..." into a bold label + text (single-word labels only)
function splitLabel(text) {
  const match = text.match(/^([A-Za-z]+):\s+(.*)$/);
  return match ? { label: match[1], rest: match[2] } : null;
}

// Turns the raw content strings into paragraphs, sub-headings and bullet lists
function renderContent(lines) {
  const blocks = [];
  let list = null;

  lines.forEach((line) => {
    const text = line.trim();
    if (!text) {
      list = null;
      return;
    }
    if (text.startsWith("•")) {
      if (!list) {
        list = { type: "list", items: [] };
        blocks.push(list);
      }
      list.items.push(text.replace(/^•\s*/, ""));
    } else {
      list = null;
      // "a) Personal Information:" style lines become sub-headings
      const isSub = /^[a-z]\)\s/.test(text);
      blocks.push({ type: isSub ? "sub" : "p", text });
    }
  });

  return blocks.map((block, i) => {
    if (block.type === "sub") {
      return (
        <h4
          key={i}
          className="pt-2 text-lg font-medium text-white"
        >
          {block.text}
        </h4>
      );
    }
    if (block.type === "p") {
      return (
        <p
          key={i}
          className="font-[family-name:var(--font-barlow)] text-[17px] leading-relaxed text-[#92979D]"
        >
          {block.text}
        </p>
      );
    }
    return (
      <ul key={i} className="space-y-3">
        {block.items.map((item, j) => {
          const parts = splitLabel(item);
          return (
            <li
              key={j}
              className="flex gap-4 font-[family-name:var(--font-barlow)] text-[17px] leading-relaxed text-[#92979D]"
            >
              <span
                aria-hidden="true"
                className="mt-[11px] h-px w-4 shrink-0 bg-[#00CFE8]"
              />
              <span>
                {parts ? (
                  <>
                    <span className="font-medium text-white">
                      {parts.label}:
                    </span>{" "}
                    {parts.rest}
                  </>
                ) : (
                  item
                )}
              </span>
            </li>
          );
        })}
      </ul>
    );
  });
}

// Parallelogram clip used on all buttons, same as the site's CTAs
const SKEW = "[clip-path:polygon(7%_0,100%_0,93%_100%,0_100%)]";

export default function PrivacyPolicyPage() {
  const [openId, setOpenId] = useState(null);

  return (
    <main
      className={`${barlow.variable} ${montserrat.variable} font-[family-name:var(--font-barlow)] bg-[#0B0B0D] text-white antialiased`}
    >
      {/* ───────────── HERO · black ───────────── */}
      <section className="relative overflow-hidden bg-[#0B0B0D] px-6 pt-36 pb-28 text-center sm:pt-44 sm:pb-32">
        {/* quiet cyan glow, bottom edge only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,207,232,0.18),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00CFE8]/60 to-transparent"
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#00CFE8]" />
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.4em] text-[#00CFE8]">
              LEGAL
            </span>
            <span className="h-px w-12 bg-[#00CFE8]" />
          </div>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-8 max-w-xl font-[family-name:var(--font-montserrat)] text-[15px] font-light leading-relaxed text-[#92979D]">
            How iKRA Studio collects, uses, stores and safeguards your
            information.
          </p>

          {LAST_UPDATED && (
            <p className="mt-4 font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.3em] text-[#92979D]">
              LAST UPDATED: {LAST_UPDATED}
            </p>
          )}

          <div className="mt-12 flex justify-center">
            <a href="#policy" className="group relative inline-flex items-center">
              <span
                className={`${SKEW} flex items-center gap-3 border border-[#00CFE8]/60 bg-transparent px-10 py-4 font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.3em] text-white transition-colors duration-300 group-hover:bg-[#00CFE8] group-hover:text-[#0B0B0D]`}
              >
                READ THE POLICY
                <ChevronDown className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── INTRO · white ───────────── */}
      <section className="bg-[#F4F5F6] px-6 py-24 text-[#0B0B0D] sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex items-center gap-5">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.4em] text-[#656B72]">
              OUR COMMITMENT
            </span>
            <span className="h-px w-28 bg-[#00B8D4]" />
          </div>

          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:col-span-5">
              Your privacy matters to us.
            </h2>

            <div className="relative space-y-6 md:col-span-7 md:pl-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 hidden h-16 w-px bg-[#00B8D4] md:block"
              />
              <p className="text-xl leading-relaxed text-[#0B0B0D]">
                At iKRA Studio, we value your privacy and are committed to
                protecting the personal information you share with us.
              </p>
              <p className="text-lg leading-relaxed text-[#656B72]">
                This Privacy Policy explains how we collect, use, store, and
                safeguard your information when you visit our website or
                engage with our services. Please read carefully before using
                our services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── POLICY ACCORDION · black ───────────── */}
      <section
        id="policy"
        className="scroll-mt-20 bg-[#0B0B0D] px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 flex items-center gap-5">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.4em] text-[#92979D]">
              ALL SECTIONS
            </span>
            <span className="h-px w-28 bg-[#00CFE8]" />
          </div>

          <div className="space-y-5">
            {sections.map((section) => {
              const isOpen = openId === section.id;
              const panelId = `policy-panel-${section.id}`;
              const buttonId = `policy-button-${section.id}`;

              return (
                <div
                  key={section.id}
                  className={`border bg-[#17191D] transition-colors duration-300 ${
                    isOpen
                      ? "border-[#00CFE8]/50"
                      : "border-white/10 hover:border-[#00CFE8]/40"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : section.id)}
                      className="flex w-full items-center gap-5 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFE8] sm:gap-7 sm:p-7"
                    >
                      <span
                        className={`flex h-14 w-14 shrink-0 items-center justify-center border transition-colors duration-300 sm:h-[70px] sm:w-[70px] ${
                          isOpen
                            ? "border-[#00CFE8] bg-[#00CFE8] text-[#0B0B0D]"
                            : "border-white/10 bg-[#0B0B0D] text-white"
                        }`}
                      >
                        {section.icon}
                      </span>

                      <span className="flex-1">
                        <span className="block font-[family-name:var(--font-montserrat)] text-[11px] font-light tracking-[0.3em] text-[#92979D]">
                          SECTION {String(section.id).padStart(2, "0")}
                        </span>
                        <span className="mt-2 block text-2xl font-medium leading-tight text-white sm:text-[28px]">
                          {section.title}
                        </span>
                      </span>

                      <ChevronDown
                        className={`h-6 w-6 shrink-0 text-white transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#00CFE8]" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {/* smooth height animation without measuring */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-5 border-t border-white/10 px-5 pb-8 pt-7 sm:px-7 sm:pl-[118px]">
                        {renderContent(section.content)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── CONTACT CTA · white ───────────── */}
      <section className="bg-[#F4F5F6] px-6 py-24 text-center text-[#0B0B0D] sm:py-28">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Questions about your privacy?
          </h2>
          <p className="mx-auto mt-6 max-w-md font-[family-name:var(--font-montserrat)] text-[15px] font-light leading-relaxed text-[#656B72]">
            To access, correct or delete your data, or to ask anything about
            this policy, get in touch with us.
          </p>

          <div className="mt-10 flex justify-center">
            <Link href="/#contact" className="group relative inline-flex">
              <span
                className={`${SKEW} flex items-center gap-3 bg-[#0B0B0D] py-4 pl-10 pr-12 font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.3em] text-white transition-colors duration-300 group-hover:bg-[#17191D]`}
              >
                CONTACT US
                <ArrowRight className="h-4 w-4 text-[#00B8D4] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              {/* cyan edge, as on the site's primary buttons */}
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 h-full w-3 -skew-x-[14deg] bg-[#00B8D4]"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}