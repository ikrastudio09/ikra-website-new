"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Barlow, Montserrat } from "next/font/google";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-montserrat",
});

const AUTOPLAY_MS = 5000;
const TICK_MS = 50;

/**
 * Images: /public/projects/<slug>/1.jpg ... 5.jpg
 *  - 1.jpg  = big preview on the left (laptop mockup / hero screenshot)
 *  - 2-5.jpg = page screenshots shown in the right-hand strip (4 visible,
 *    add more and the strip scrolls)
 */

const projects = [
  {
    slug: "knotch",
    name: "KNOTCH",
    category: "Fashion E-Commerce Platform",
    description:
      "A premium fashion e-commerce platform designed for a modern streetwear brand, blending minimal aesthetics with a seamless shopping experience.",
    client: "KNOTCH",
    timeline: "4 Weeks",
    stack: ["Next.js", "Tailwind CSS", "MongoDB", "Node.js"],
    url: "https://www.knotch.in/",
    shots: [
    { src: "/Images/knotch1.jpeg", alt: "Knotch hero section 1" },
    { src: "/Images/knotch2.jpeg", alt: "Knotch hero section 2" },
    { src: "/Images/knotch3.jpeg", alt: "Knotch collection" },
    { src: "/Images/knotch4.jpeg", alt: "Knotch products" },
    { src: "/Images/knotch5.jpeg", alt: "Knotch details" },
  ],
  },
  {
    slug: "keptalive",
    name: "KEPTALIVE",
    category: "Clothing E-Commerce Platform",
    description:
      "Keptalive is a modern limited-edition fashion e-commerce platform designed around exclusivity and archival streetwear culture. The website features a clean luxury-inspired UI, responsive product catalog, immersive brand storytelling, secure checkout integration, and smooth cross-device performance. ",
    client: "Keptalive",
    timeline: "3 Weeks",
    stack: ["Next.js", "Tailwind CSS", "Shopify", "SQL"],
    url: "https://www.keptalive.in/",
    shots: [
    { src: "/Images/keptalive1.jpeg", alt: "Keptalive hero section" },
    { src: "/Images/keptalive2.jpeg", alt: "Keptalive carousel" },
    { src: "/Images/keptalive3.jpeg", alt: "Keptalive products grid" },
    { src: "/Images/keptalive4.jpeg", alt: "Keptalive products page" },
    { src: "/Images/keptalive5.jpeg", alt: "Keptalive brand identity" },
  ],
  },
  {
    slug: "rajput-royals",
    name: "RAJPUT ROYALS",
    category: "Wedding Destination Promotional Website",
    description:
      "Rajput Royals is a premium wedding destination website designed to showcase luxurious event spaces, royal-themed celebrations, and hospitality services. Built with a strong focus on visuals, performance, and user experience, the website reflects the grandeur and sophistication of the brand while providing visitors with an engaging experience.",
    client: "Rajput Royals",
    timeline: "2 Weeks",
    stack: ["Next.js", "Tailwind CSS", "Mail JS"],
    url: "https://www.rajputroyals.in/",
     shots: [
    { src: "/Images/rajput1.jpeg", alt: "Rajput Royals hero section" },
    { src: "/Images/rajput2.jpeg", alt: "Rajput Royals Amenities" },
    { src: "/Images/rajput3.jpeg", alt: "Rajput Royals grid" },
    { src: "/Images/rajput5.jpeg", alt: "About Rajput Royals" },
    { src: "/Images/rajput4.jpeg", alt: "Rajput Royals Story" },
  ],
  },
  {
    slug: "rexory",
    name: "REXORY",
    category: "Graphic Designer Portfolio",
    description:
      "Rexory is a graphic design portfolio platform crafted to present creative projects, brand concepts, and visual artwork in a refined digital format. Developed to emphasize creativity, originality, and professional presentation, the platform serves as a visually compelling space that effectively showcases the designer’s artistic approach and design capabilities.",
    client: "Raghav Asawa",
    timeline: "2 Weeks",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Mail JS"],
    url: "https://www.rexory.in/",
    shots: [
    { src: "/Images/rex1.jpeg", alt: "Rexory hero section" },
    { src: "/Images/rex2.jpeg", alt: "Rexory about us page" },
    { src: "/Images/rex3.jpeg", alt: "Designers Modes" },
    { src: "/Images/rex4.jpeg", alt: "Designer Skill set" },
    { src: "/Images/rex5.jpeg", alt: "Rexory Portfolio" },
  ],
  },
  {
    slug: "blissfulnest",
    name: "BLISSFULNEST",
    category: "Home & Wellness E-Commerce",
    description:
      "Blissfulnest Design Studio is a luxury interior design practice dedicated to creating thoughtfully curated spaces that blend aesthetics, functionality, and individuality. The website showcases the studio's portfolio of residential and commercial projects through an immersive and visually refined experience.",
    client: "Blissfulnest",
    timeline: "2 Weeks",
    stack: ["Next.js", "Tailwind CSS", "Stripe", "Mail JS"],
    url: "https://www.blissfulnestdesignstudio.in/",
    shots: [
    { src: "/Images/bds1.jpeg", alt: "Blissfulnest Design Studio hero section" },
    { src: "/Images/bds2.jpeg", alt: "Blissfulnest Design Studio transformation" },
    { src: "/Images/bds3.jpeg", alt: "About Blissfulnest Design Studio " },
    { src: "/Images/bds4.jpeg", alt: "Blissfulnest Design Studio Features" },
    { src: "/Images/bds5.jpeg", alt: "Blissfulnest Design Studio FAQ" },
  ],
  },
  {
    slug: "datagenixai",
    name: "DATAGENIXAI",
    category: "AI SaaS Platform",
    description:
      "A product website and dashboard preview for an AI data platform, built to explain complex features in a clear, visual way.",
    client: "DatagenixAI",
    timeline: "4 Weeks",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Mail JS"],
    url: "https://www.datagenix.in/",
    shots: [
    { src: "/Images/dg1.jpeg", alt: "DatagenixAi Services" },
    { src: "/Images/dg2.jpeg", alt: "DatagenixAi Services" },
    { src: "/Images/dg3.jpeg", alt: "DatagenixAi Services" },
    { src: "/Images/dg4.jpeg", alt: "DatagenixAi Services" },
    { src: "/Images/dg5.jpeg", alt: "DatagenixAi Services" },
  ],
  },
];

const pad = (n) => String(n).padStart(2, "0");

export default function FeaturedWork() {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0); // 0 = main preview, 1+ = gallery pick
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const total = projects.length;

  const goTo = (index) => {
    setActive((index + total) % total);
    setShot(0);
    setProgress(0);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setInterval(() => {
      setProgress((p) => p + (TICK_MS / AUTOPLAY_MS) * 100);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [paused, reduceMotion]);

  useEffect(() => {
    if (progress >= 100) {
      setActive((a) => (a + 1) % total);
      setShot(0);
      setProgress(0);
    }
  }, [progress, total]);

  return (
    <section
      id="work"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={`${barlow.variable} ${montserrat.variable} relative w-full bg-[#0B0B0D] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-14`}
    >
      <div className="mx-auto max-w-7xl">
        {/* ───────── Header ───────── */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-6">
              <span className="font-[family-name:var(--font-montserrat)] text-xs font-light uppercase tracking-[0.3em] text-white">
                Featured Work
              </span>
              <span className="h-px w-16 bg-[#00CFE8]" />
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-barlow)] text-4xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">
              Web Experiences <span className="text-[#00CFE8]">We’ve Built</span>
            </h2>
          </div>

          <p className="pb-2 font-[family-name:var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-[#92979D]">
            Selected Website Projects
            <span className="mx-2">/</span>
            <span className="font-normal text-[#00CFE8]">{pad(total)}</span>
          </p>
        </div>

        {/* ───────── Tabs ───────── */}
        <div
          role="tablist"
          aria-label="Featured website projects"
          className="mt-9 overflow-x-auto border-b border-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex min-w-[820px] items-stretch justify-between">
            {projects.map((p, i) => {
              const isActive = i === active;
              return (
                <div key={p.slug} className="flex items-stretch">
                  {i !== 0 && (
                    <span className="my-auto h-4 w-px bg-white/15" aria-hidden="true" />
                  )}
                  <button
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goTo(i)}
                    className="group relative flex items-center gap-3 px-5 pb-3.5 pt-3 focus-visible:outline-none"
                  >
                    <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-light text-[#92979D]">
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`font-[family-name:var(--font-barlow)] text-xs font-semibold uppercase tracking-[0.06em] transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-white/70 group-hover:text-white group-focus-visible:text-white"
                      }`}
                    >
                      {p.name}
                    </span>
                    <span
                      className={`absolute inset-x-0 -bottom-px h-[2px] bg-[#00CFE8] transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ───────── Panels (stacked, cross-fade) ───────── */}
        <div className="mt-8 grid">
          {projects.map((p, i) => {
            const isActive = i === active;
            const current = isActive ? shot : 0;
            const gallery = p.shots.slice(1);

            return (
              <article
                key={p.slug}
                role="tabpanel"
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 grid gap-10 transition-all duration-700 ease-out lg:grid-cols-[minmax(0,30fr)_minmax(0,70fr)] lg:gap-8 ${
                  isActive
                    ? "visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible translate-y-3 opacity-0"
                }`}
              >
                {/* ── Left column ── */}
                <div className="flex flex-col lg:justify-between lg:py-2">
                  <div>
                    <p className="font-[family-name:var(--font-barlow)] text-xs font-semibold tracking-wide">
                      <span className="text-[#00CFE8]">{pad(i + 1)}</span>
                      <span className="text-[#92979D]"> / {pad(total)}</span>
                    </p>

                    <h3 className="mt-3 font-[family-name:var(--font-barlow)] text-[2.75rem] font-bold uppercase leading-none tracking-tight">
                      {p.name}
                    </h3>
                    <p className="mt-2 font-[family-name:var(--font-barlow)] text-[15px] font-medium text-[#92979D]">
                      {p.category}
                    </p>

                    <p className="mt-5 max-w-[22rem] font-[family-name:var(--font-barlow)] text-[13.5px] font-medium leading-[1.55] text-white/90">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-stretch lg:mt-0">
                    <div className="border-l border-[#00CFE8] pr-6 pl-3">
                      <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-light text-[#92979D]">
                        Client
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-barlow)] text-[13px] font-semibold">
                        {p.client}
                      </p>
                    </div>
                    <div className="border-l border-white/15 pl-4">
                      <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-light text-[#92979D]">
                        Timeline
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-barlow)] text-[13px] font-semibold">
                        {p.timeline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 lg:mt-0">
                    <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-light text-[#92979D]">
                      Tech Stack
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-white/15 bg-[#17191D] px-3 py-1 font-[family-name:var(--font-montserrat)] text-[9px] font-light text-white"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA: slanted outline button with the cyan bar attached */}
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="group mt-8 inline-flex w-fit -skew-x-[20deg] items-stretch pl-2 lg:mt-0"
                  >
                    <span className="flex items-center border border-white/50 px-9 py-3 transition-colors duration-300 group-hover:border-[#00CFE8]">
                      <span className="flex skew-x-[20deg] items-center gap-3 font-[family-name:var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-white">
                        Visit Website
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 text-[#00CFE8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17L17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-2 bg-[#00CFE8] transition-all duration-300 group-hover:w-3"
                    />
                  </a>
                </div>

                {/* ── Right column: full-bleed preview + screenshot strip ── */}
                <div className="grid min-w-0 gap-2 lg:grid-cols-[minmax(0,75.5fr)_minmax(0,24.5fr)]">
                  {/* Main preview — image fills the whole frame, nothing on top */}
                  <div className="relative aspect-[10/7] w-full overflow-hidden rounded-lg border border-white/10 bg-[#17191D]">
                    {p.shots.map((s, j) => (
                      <Image
                        key={s.src}
                        src={s.src}
                        alt={s.alt}
                        fill
                        priority={i === 0 && j === 0}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className={`object-cover transition-opacity duration-500 ${
                          j === current ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Strip: 4 page screenshots, white cards on a dark rail */}
                  <div className="relative rounded-xl border border-white/10 bg-[#17191D]">
                    <div
                      aria-label={`${p.name} screenshots`}
                      className="flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none] lg:absolute lg:inset-0 lg:grid lg:grid-cols-1 lg:overflow-x-hidden lg:overflow-y-auto [&::-webkit-scrollbar]:hidden"
                      style={{
                        gridAutoRows: "calc((100% - 24px) / 4)",
                      }}
                    >
                      {gallery.map((s, j) => {
                        const index = j + 1;
                        const selected = index === current;
                        return (
                          <button
                            key={s.src}
                            onClick={() => setShot(selected ? 0 : index)}
                            tabIndex={isActive ? 0 : -1}
                            aria-label={`Show screenshot ${index + 1} of ${p.name}`}
                            aria-pressed={selected}
                            className={`relative aspect-[2/1] w-40 shrink-0 overflow-hidden rounded-md bg-white transition-all duration-300 focus-visible:outline-none lg:aspect-auto lg:w-full ${
                              selected
                                ? "ring-2 ring-[#00CFE8]"
                                : "ring-1 ring-transparent hover:ring-[#00CFE8]/70 focus-visible:ring-[#00CFE8]"
                            }`}
                          >
                            <Image
                              src={s.src}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 14vw, 160px"
                              className="object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ───────── Controls ───────── */}
        <div className="mt-6 flex items-center justify-end gap-9">
          <div className="flex items-center gap-1.5">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.name}`}
                className="relative h-[2px] w-8 overflow-hidden bg-white/20 sm:w-9"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-[#00CFE8]"
                  style={{
                    width:
                      i === active
                        ? `${reduceMotion ? 100 : Math.min(progress, 100)}%`
                        : "0%",
                  }}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-5 pr-1 text-white">
            <button
              onClick={() => goTo(active - 1)}
              aria-label="Previous project"
              className="transition-colors duration-300 hover:text-[#00CFE8] focus-visible:text-[#00CFE8] focus-visible:outline-none"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              onClick={() => goTo(active + 1)}
              aria-label="Next project"
              className="transition-colors duration-300 hover:text-[#00CFE8] focus-visible:text-[#00CFE8] focus-visible:outline-none"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}