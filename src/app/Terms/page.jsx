"use client";

// app/TermsAndConditions/page.jsx
// Requires: tailwindcss, lucide-react  (npm i lucide-react)

import { useState } from "react";
import Link from "next/link";
import { Barlow, Montserrat } from "next/font/google";
import {
  Palette,
  FileText,
  Globe,
  CreditCard,
  Shield,
  Users,
  Edit3,
  Zap,
  AlertTriangle,
  Clock,
  Ban,
  BookOpen,
  Scale,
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

const sections = [
  {
    id: 1,
    title: "About iKRA Studio",
    icon: <Palette className="w-5 h-5" />,
    content: [
      "iKRA Studio is a digital design and development studio offering comprehensive services including:",
      "• Website Design & Development - Creating responsive, modern web experiences",
      "• UI/UX Design - Crafting intuitive and engaging user interfaces",
      "• Branding & Logo Design - Building memorable brand identities",
      "• Graphic Design - Delivering impactful visual communications",
      "• Performance Optimization - Ensuring fast, efficient digital solutions",
      "• Maintenance & Support - Providing ongoing technical assistance",
      "",
      "All services are provided based on mutually agreed project scope, timelines, and deliverables defined in our project agreements.",
    ],
  },
  {
    id: 2,
    title: "Acceptance of Terms",
    icon: <FileText className="w-5 h-5" />,
    content: [
      "By accessing this website or engaging our services, you acknowledge that you have read, understood, and agreed to these Terms & Conditions in their entirety.",
      "",
      "If you do not agree with any part of these Terms, you must immediately cease using our website and refrain from engaging our services.",
      "",
      "These Terms constitute a legally binding agreement between you (the 'Client') and iKRA Studio (the 'Studio').",
    ],
  },
  {
    id: 3,
    title: "Services & Scope",
    icon: <Globe className="w-5 h-5" />,
    content: [
      "• All projects are executed based on a mutually agreed scope of work, documented in writing prior to project commencement.",
      "",
      "• Any changes, additions, or modifications outside the agreed scope may require additional time, resources, and cost adjustments.",
      "",
      "• Project timelines are estimates based on the complexity of work, feedback cycles, and client responsiveness. Delays in client feedback or approval may extend delivery timelines.",
      "",
      "• We reserve the right to use third-party tools, plugins, frameworks, and services to deliver optimal results for your project.",
    ],
  },
  {
    id: 4,
    title: "Payments & Pricing",
    icon: <CreditCard className="w-5 h-5" />,
    content: [
      "• All pricing is communicated clearly and finalized before project initiation through a written proposal or agreement.",
      "",
      "• Payment structures may vary by project and can include: advance payment, milestone-based payments, or full payment upon completion.",
      "",
      "• All payments made are non-refundable unless explicitly stated otherwise in a separate written agreement.",
      "",
      "• Delayed payments may result in project suspension, delayed delivery, or termination of services. Interest charges may apply to overdue payments.",
      "",
      "• We accept payments via bank transfer, UPI, or other mutually agreed methods. Payment confirmations must be shared promptly.",
    ],
  },
  {
    id: 5,
    title: "Intellectual Property",
    icon: <Shield className="w-5 h-5" />,
    content: [
      "• Upon receipt of full payment, ownership of the final approved deliverables is transferred to the Client, unless otherwise specified in writing.",
      "",
      "• iKRA Studio retains the perpetual right to showcase completed work in its portfolio, website, social media, case studies, and promotional materials.",
      "",
      "• All concepts, drafts, wireframes, prototypes, and unused designs remain the exclusive intellectual property of iKRA Studio.",
      "",
      "• The Client warrants that all materials provided (content, images, logos, etc.) are either owned by them or used with proper authorization.",
      "",
      "• iKRA Studio is not liable for any copyright or trademark infringement arising from client-provided materials.",
    ],
  },
  {
    id: 6,
    title: "Client Responsibilities",
    icon: <Users className="w-5 h-5" />,
    content: [
      "Clients agree to fulfill the following responsibilities:",
      "",
      "• Provide accurate, complete, and timely information, content, assets, and materials required for the project.",
      "",
      "• Respond to feedback requests, questions, and approval requests in a timely manner to avoid project delays.",
      "",
      "• Ensure they have the legal rights to all materials (text, images, logos, videos) provided to iKRA Studio.",
      "",
      "• Review deliverables thoroughly at each stage and provide clear, actionable feedback.",
      "",
      "• Delays caused due to lack of client input, unresponsiveness, or incomplete information may affect project timelines and are not the responsibility of iKRA Studio.",
    ],
  },
  {
    id: 7,
    title: "Revisions & Feedback",
    icon: <Edit3 className="w-5 h-5" />,
    content: [
      "• A reasonable number of revisions are included as per the agreed project scope and will be specified in the proposal.",
      "",
      "• Excessive revisions or changes beyond the agreed scope may be subject to additional charges at our standard hourly rate.",
      "",
      "• Client approval at each project stage (wireframes, design mockups, development phases) is considered final before proceeding to the next phase.",
      "",
      "• Major changes or alterations after approval may be treated as new project requirements and billed accordingly.",
      "",
      "• All feedback must be consolidated and provided in writing via email or project management tools for proper documentation.",
    ],
  },
  {
    id: 8,
    title: "Third-Party Tools & Services",
    icon: <Zap className="w-5 h-5" />,
    content: [
      "iKRA Studio may utilize third-party tools, frameworks, hosting providers, plugins, or services to deliver high-quality results.",
      "",
      "We are not responsible for:",
      "• Downtime, service interruptions, or technical issues caused by third-party service providers",
      "• Future changes in third-party pricing, licensing, or service policies",
      "• Compatibility issues arising from third-party updates or changes",
      "",
      "Any ongoing costs for third-party services (hosting, domains, premium plugins, etc.) are the responsibility of the Client unless otherwise agreed.",
    ],
  },
  {
    id: 9,
    title: "Limitation of Liability",
    icon: <AlertTriangle className="w-5 h-5" />,
    content: [
      "iKRA Studio shall not be held liable for:",
      "",
      "• Any indirect, incidental, consequential, or punitive damages arising from the use of our services or deliverables",
      "",
      "• Loss of data, revenue, business opportunities, or profits",
      "",
      "• Issues, damages, or losses arising from client misuse, modification, or unauthorized use of delivered products",
      "",
      "• Third-party service failures, security breaches, or technical issues beyond our control",
      "",
      "Our total liability is strictly limited to the amount paid by the Client for the specific service in question. This limitation applies regardless of the form of action, whether in contract, tort, negligence, or otherwise.",
    ],
  },
  {
    id: 10,
    title: "Maintenance & Support",
    icon: <Clock className="w-5 h-5" />,
    content: [
      "• Post-delivery maintenance and technical support are provided only if explicitly agreed upon in a separate maintenance agreement.",
      "",
      "• Standard project delivery includes a limited support period (as specified in the proposal) for bug fixes and technical issues related to the delivered work.",
      "",
      "• Support requests outside the agreed scope, timeline, or for issues arising from client modifications may incur additional charges.",
      "",
      "• Ongoing maintenance packages are available and can be discussed separately based on client requirements.",
    ],
  },
  {
    id: 11,
    title: "Termination",
    icon: <Ban className="w-5 h-5" />,
    content: [
      "Either party may terminate a project with written notice. In the event of termination:",
      "",
      "• Work completed up to the point of termination will be billed at the agreed rates",
      "",
      "• All advance payments made are non-refundable",
      "",
      "• All intellectual property rights to unfinished, incomplete, or draft work remain exclusively with iKRA Studio",
      "",
      "• The Client must settle all outstanding invoices within 7 business days of termination",
      "",
      "• iKRA Studio may terminate services immediately for non-payment, breach of terms, or abusive behavior without refund",
    ],
  },
  {
    id: 12,
    title: "Privacy & Confidentiality",
    icon: <Shield className="w-5 h-5" />,
    content: [
      "• Any personal, business, or proprietary information shared with iKRA Studio is handled with strict confidentiality and professionalism.",
      "",
      "• We will not share client information with third parties except where required by law or necessary for project execution (e.g., hosting providers, payment processors).",
      "",
      "• Both parties agree to keep confidential any sensitive business information disclosed during the course of the project.",
      "",
      "• For detailed information on data handling, please refer to our Privacy Policy.",
    ],
  },
  {
    id: 13,
    title: "Changes to Terms",
    icon: <BookOpen className="w-5 h-5" />,
    content: [
      "• iKRA Studio reserves the right to update, modify, or revise these Terms & Conditions at any time without prior notice.",
      "",
      "• Any changes will be effective immediately upon posting on this website.",
      "",
      "• Continued use of our website or services following any updates implies acceptance of the revised Terms.",
      "",
      "• It is the Client's responsibility to review these Terms periodically to stay informed of any changes.",
    ],
  },
  {
    id: 14,
    title: "Governing Law & Dispute Resolution",
    icon: <Scale className="w-5 h-5" />,
    content: [
      "• These Terms & Conditions are governed by and construed in accordance with the laws of India.",
      "",
      "• Any disputes, claims, or disagreements arising from these Terms or our services shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.",
      "",
      "• Both parties agree to attempt to resolve disputes amicably through good-faith negotiation before pursuing legal action.",
      "",
      "• In case of any legal proceedings, the prevailing party shall be entitled to recover reasonable attorney fees and costs.",
    ],
  },
];

// Turns the raw content strings into paragraphs and bullet lists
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
      blocks.push({ type: "p", text });
    }
  });

  return blocks.map((block, i) =>
    block.type === "p" ? (
      <p
        key={i}
        className="font-[family-name:var(--font-barlow)] text-[17px] leading-relaxed text-[#92979D]"
      >
        {block.text}
      </p>
    ) : (
      <ul key={i} className="space-y-3">
        {block.items.map((item, j) => (
          <li
            key={j}
            className="flex gap-4 font-[family-name:var(--font-barlow)] text-[17px] leading-relaxed text-[#92979D]"
          >
            <span
              aria-hidden="true"
              className="mt-[11px] h-px w-4 shrink-0 bg-[#00CFE8]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  );
}

// Parallelogram clip used on all buttons, same as the site's CTAs
const SKEW = "[clip-path:polygon(7%_0,100%_0,93%_100%,0_100%)]";

export default function TermsAndConditionsPage() {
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
            Terms &amp; Conditions
          </h1>

          <p className="mx-auto mt-8 max-w-xl font-[family-name:var(--font-montserrat)] text-[15px] font-light leading-relaxed text-[#92979D]">
            The agreement between you and iKRA Studio when you use our website
            or engage our services.
          </p>

          <div className="mt-12 flex justify-center">
            <a
              href="#terms"
              className="group relative inline-flex items-center"
            >
              <span
                className={`${SKEW} flex items-center gap-3 border border-[#00CFE8]/60 bg-transparent px-10 py-4 font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.3em] text-white transition-colors duration-300 group-hover:bg-[#00CFE8] group-hover:text-[#0B0B0D]`}
              >
                READ THE TERMS
                <ChevronDown className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── AGREEMENT · white ───────────── */}
      <section className="bg-[#F4F5F6] px-6 py-24 text-[#0B0B0D] sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex items-center gap-5">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-light tracking-[0.4em] text-[#656B72]">
              THE AGREEMENT
            </span>
            <span className="h-px w-28 bg-[#00B8D4]" />
          </div>

          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:col-span-5">
              Please read these terms carefully before working with us.
            </h2>

            <div className="relative space-y-6 md:col-span-7 md:pl-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 hidden h-16 w-px bg-[#00B8D4] md:block"
              />
              <p className="text-xl leading-relaxed text-[#0B0B0D]">
                Welcome to iKRA Studio. By accessing or using our website and
                services, you agree to comply with and be bound by the
                following Terms &amp; Conditions.
              </p>
              <p className="text-lg leading-relaxed text-[#656B72]">
                These Terms constitute a legally binding agreement between you
                (the &ldquo;Client&rdquo;) and iKRA Studio (the
                &ldquo;Studio&rdquo;). Please read them carefully before
                engaging with our services. If you do not agree to these
                Terms, you must refrain from using our website or services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── TERMS ACCORDION · black ───────────── */}
      <section
        id="terms"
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
              const panelId = `terms-panel-${section.id}`;
              const buttonId = `terms-button-${section.id}`;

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
            Questions about these terms?
          </h2>
          <p className="mx-auto mt-6 max-w-md font-[family-name:var(--font-montserrat)] text-[15px] font-light leading-relaxed text-[#656B72]">
            Talk to us before you start. We&apos;ll clear up anything that
            isn&apos;t clear.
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