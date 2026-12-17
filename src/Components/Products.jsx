"use client";

import { useEffect, useRef, useState } from "react";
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

// Shown top-right of the header ("Our Clients / 06+")
const CLIENT_COUNT = "06+";

/**
 * Images: /public/products/<slug>/1.jpg ... 4.jpg
 *  - 1.jpg   = big preview on the left (laptop mockup / hero screenshot)
 *  - 2-4.jpg = screenshots shown in the right-hand strip (3 visible)
 *
 * Client logos: /public/clients/<name>.png  (wordmark / logo, light on dark works best)
 */

const products = [
  {
    slug: "auction",
    tab: "Auction",
    name: "Auction Software",
    description:
      "A complete digital auction platform to create, manage and conduct auctions with real-time bidding, tracking and reporting.",
    clients: ["Jain Premiere League", "Maratha Premiere League", "Crazy Cricket League, Solapur", "Illuseum Premiere League", "Superstar Premiere League", "Battle of Shuttlecrown Badminton League"],
    url: "/Product/#auction",
    shots: [
      { src: "/Images/auction5.jpeg", alt: "Auction Platform Player Display" },
      { src: "/Images/auction2.jpeg", alt: "Auction Platform Settings" },
      { src: "/Images/auction3.jpeg", alt: "Auction Teams" },
      { src: "/Images/auction4.jpeg", alt: "Auction Team Purse and Bid" },
    ],
  },
  {
    slug: "cricket-scoring",
    tab: "Cricket Scoring",
    name: "Cricket Scoring Software",
    description:
      "Ball-by-ball live scoring with player stats, match summaries and tournament tables, built for clubs and leagues.",
    clients: ["Maheshwari Premiere League", "Jain Premiere League", "MHSPL"],
    url: "/Product/#cricket",
    shots: [
      { src: "/Images/scoring10.jpeg", alt: "Cricket Scorecard" },
      { src: "/Images/scoring2.jpeg", alt: "Cricket Points Table" },
      { src: "/Images/scoring3.jpeg", alt: "Team Qualification Calculator" },
      { src: "/Images/scoring1.jpeg", alt: "Scoring Dashboard" },
    ],
  },
  {
    slug: "crm",
    tab: "CRM",
    name: "CRM Software",
    description:
      "A simple, powerful CRM to track leads, manage customers and follow every deal from first enquiry to closing.",
    clients: ["Oil Culture", "MMA, Pune"],
    url: "/Product/#crm",
    shots: [
      { src: "/Images/crm4.png", alt: "Insurance CRM Dashboard" },
      { src: "/Images/crm2.png", alt: "Payment CRM " },
      { src: "/Images/crm3.png", alt: "Policies CRM " },
      { src: "/Images/crm1.png", alt: "Reports and Analytics CRM" },
    ],
  },
  {
    slug: "hotel-management",
    tab: "Restaurant Management",
    name: "Restaurant Management Software",
    description:
      "An all-in-one restaurant management system to streamline table reservations, order management, billing, kitchen operations, inventory tracking, and customer experiences with real-time insights.",
    clients: ["Celeste", "Woodhouse"],
    url: "/Product/#restaurant",
    shots: [
      { src: "/Images/resto4.png", alt: "Restaurant Reports and Analytics" },
      { src: "/Images/resto2.png", alt: "Restaurant Loyalty Program" },
      { src: "/Images/resto3.png", alt: "Restaurant Customer CRM" },
      { src: "/Images/resto1.png", alt: "Restaurant Kitchen Display" },
    ],
  },
  {
    slug: "cold-storage",
    tab: "Cold Storage",
    name: "Cold Storage Software",
    description:
      "Track stock, chambers, rentals and payments in one place, with clear reports for every lot and every customer.",
    clients: ["Majalekar Cold Storage"],
    url: "/Product/#cold-storage",
    shots: [
      { src: "/Images/cs6.jpeg", alt: "Cold Storage Inward" },
      { src: "/Images/cs10.jpeg", alt: "Cold Storage Outward" },
      { src: "/Images/cs8.jpeg", alt: "Cold Storage Inventory" },
      { src: "/Images/cs9.jpeg", alt: "Cold Storage Stock Movement" },
    ],
  },
  {
    slug: "pharma-sfa",
    tab: "Pharma SFA",
    name: "Pharma SFA Software",
    description:
      "A sales force automation app for pharma teams to plan visits, log orders and monitor field performance in real time.",
    clients: ["Velanka Healthcare", "Malu Medico Pvt. Ltd."],
    url: "/Product/#pharma-sfa",
    shots: [
      { src: "/Images/vel1.jpeg", alt: "Dashboard" },
      { src: "/Images/vel2.jpeg", alt: "Doctors" },
      { src: "/Images/vel3.jpeg", alt: "Returns" },
      { src: "/Images/vel4.jpeg", alt: "Monthly Entries" },
    ],
  },
];

const pad = (n) => String(n).padStart(2, "0");

export default function ProductsSection() {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0); // 0 = main preview, 1+ = gallery pick
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const tabsRef = useRef(null);
  const tabRefs = useRef([]);

  const total = products.length;

  const goTo = (index) => {
    setActive((index + total) % total);
    setShot(0);
    setProgress(0);
  };

  // keep the active tab first on the left (phone/tablet)
  useEffect(() => {
    const box = tabsRef.current;
    const el = tabRefs.current[active];
    if (!box || !el) return;
    box.scrollTo({ left: el.offsetLeft, behavior: "smooth" });
  }, [active]);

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
      id="products"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={`${barlow.variable} ${montserrat.variable} relative w-full overflow-hidden bg-[#0B0B0D] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-6`}
    >
      <div className="mx-auto max-w-7xl">
        {/* ───────── Header ───────── */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-6">
              <span className="font-[family-name:var(--font-montserrat)] text-xs font-light uppercase tracking-[0.3em] text-white">
                Our Products
              </span>
              <span className="h-px w-16 bg-[#00CFE8]" />
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-barlow)] text-4xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">
              Products <span className="text-[#00CFE8]">We’ve Built</span>
            </h2>
          </div>

          <p className="pb-2 font-[family-name:var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-[#92979D]">
            Our Clients
            <span className="mx-2">/</span>
            <span className="font-normal text-[#00CFE8]">{CLIENT_COUNT}</span>
          </p>
        </div>

        {/* ───────── Tabs ───────── */}
        {/* Phone/tablet: scrolls, active tab always first on the left.
            Laptop (xl+): all 6 tabs spread across the row. */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Our products"
          className="relative mt-9 flex overflow-x-auto border-b border-white/10 xl:justify-between [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p, i) => {
            const isActive = i === active;
            return (
              <div key={p.slug} className="flex shrink-0 items-stretch">
                {i !== 0 && (
                  <span className="my-auto h-4 w-px bg-white/15" aria-hidden="true" />
                )}
                <button
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(i)}
                  className="group relative flex items-center gap-2 whitespace-nowrap px-4 pb-3.5 pt-3 focus-visible:outline-none xl:gap-3 xl:px-5"
                >
                  <span
                    className={`font-[family-name:var(--font-montserrat)] text-[10px] font-light transition-colors duration-300 ${
                      isActive ? "text-[#00CFE8]" : "text-[#92979D]"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-barlow)] text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors duration-300 sm:text-xs xl:tracking-[0.06em] ${
                      isActive
                        ? "text-white"
                        : "text-white/70 group-hover:text-white group-focus-visible:text-white"
                    }`}
                  >
                    {p.tab}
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
          {/* spacer so the last tabs can also scroll to the left edge */}
          <span aria-hidden="true" className="w-[70%] shrink-0 xl:hidden" />
        </div>

        {/* ───────── Panels (stacked) ───────── */}
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)]">
          {products.map((p, i) => {
            const isActive = i === active;
            const current = isActive ? shot : 0;
            const gallery = p.shots.slice(1);

            return (
              <article
                key={p.slug}
                role="tabpanel"
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-6 xl:grid-cols-[minmax(0,30fr)_minmax(0,70fr)] xl:gap-8 ${
                  isActive
                    ? "visible translate-y-0 opacity-100 transition-[opacity,transform] duration-500 ease-out"
                    : "pointer-events-none invisible translate-y-3 opacity-0"
                }`}
              >
                {/* ── Images: first on phone, right half on tablet, right 70% on laptop ── */}
                <div className="order-1 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2 md:order-2 md:self-start xl:self-auto xl:grid-cols-[minmax(0,75.5fr)_minmax(0,24.5fr)]">
                  {/* Main preview */}
                  <div className="relative aspect-[10/7] w-full overflow-hidden rounded-lg border border-white/10 bg-[#17191D]">
                    {p.shots.map((s, j) => (
                      <Image
                        key={s.src}
                        src={s.src}
                        alt={s.alt}
                        fill
                        priority={i === 0 && j === 0}
                        sizes="(min-width: 1280px) 50vw, 100vw"
                        className={`object-cover transition-opacity duration-500 ${
                          j === current ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Strip: 3 thumbnails in a row on phone/tablet, vertical rail on laptop */}
                  <div className="relative min-w-0 rounded-xl border border-white/10 bg-[#17191D]">
                    <div
                      aria-label={`${p.name} screenshots`}
                      className="flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none] xl:absolute xl:inset-0 xl:grid xl:grid-cols-1 xl:overflow-x-hidden xl:overflow-y-auto [&::-webkit-scrollbar]:hidden"
                      style={{ gridAutoRows: "calc((100% - 16px) / 3)" }}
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
                            className={`relative aspect-[16/10] w-[calc((100%-1rem)/3)] shrink-0 overflow-hidden rounded-md bg-white transition-all duration-300 focus-visible:outline-none xl:aspect-auto xl:w-full ${
                              selected
                                ? "ring-2 ring-[#00CFE8]"
                                : "ring-1 ring-transparent hover:ring-[#00CFE8]/70 focus-visible:ring-[#00CFE8]"
                            }`}
                          >
                            <Image
                              src={s.src}
                              alt=""
                              fill
                              sizes="(min-width: 1280px) 14vw, 33vw"
                              className="object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* ── Left column (details) ── */}
                <div className="order-2 flex min-w-0 flex-col md:order-1 xl:justify-between xl:py-2">
                  <div>
                    <p className="font-[family-name:var(--font-barlow)] text-xs font-semibold tracking-wide">
                      <span className="text-[#00CFE8]">{pad(i + 1)}</span>
                      <span className="text-[#92979D]"> / {pad(total)}</span>
                    </p>

                    <h3 className="mt-3 font-[family-name:var(--font-barlow)] text-4xl font-bold uppercase leading-none tracking-tight sm:text-[2.75rem] md:text-4xl xl:text-[2.75rem]">
                      {p.name}
                    </h3>

                    <p className="mt-5 max-w-[22rem] font-[family-name:var(--font-barlow)] text-[13.5px] font-medium leading-[1.55] text-white/90 max-xl:max-w-none">
                      {p.description}
                    </p>
                  </div>

                  {/* Our clients */}
                  <div className="mt-7 xl:mt-0">
                    <p className="border-l-2 border-[#00CFE8] pl-3 font-[family-name:var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.3em] text-white">
                      Our Clients
                    </p>
                    <ul className="mt-3 grid max-w-[18rem] grid-cols-3 gap-2 max-xl:max-w-none">
                      {p.clients.map((client) => (
                        <li
                          key={client}
                          className="flex min-h-[40px] items-center justify-center break-words rounded-md border border-white/10 bg-[#17191D] px-2 py-1 text-center text-xs leading-tight text-white"
                        >
                          {client}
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
                    className="group mt-8 inline-flex w-fit -skew-x-[20deg] items-stretch pl-2 xl:mt-0"
                  >
                    <span className="flex items-center border border-white/50 px-9 py-3 transition-colors duration-300 group-hover:border-[#00CFE8]">
                      <span className="flex skew-x-[20deg] items-center gap-3 font-[family-name:var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-white">
                        Explore Product
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 text-[#00CFE8] transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-2 bg-[#00CFE8] transition-all duration-300 group-hover:w-3"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* ───────── Controls ───────── */}
        <div className="mt-6 flex items-center justify-between gap-6 sm:justify-end sm:gap-9">
          <div className="flex items-center gap-1.5">
            {products.map((p, i) => (
              <button
                key={p.slug}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.name}`}
                className="relative h-[2px] w-6 overflow-hidden bg-white/20 sm:w-9"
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
              aria-label="Previous product"
              className="transition-colors duration-300 hover:text-[#00CFE8] focus-visible:text-[#00CFE8] focus-visible:outline-none"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              onClick={() => goTo(active + 1)}
              aria-label="Next product"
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