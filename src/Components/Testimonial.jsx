"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * iKRA – Testimonials section (white section)
 * Next.js (JSX) + Tailwind CSS, all styles inline via classes.
 *
 * Fonts (already loaded in your layout / other sections):
 *   Barlow     -> var(--font-barlow)
 *   Montserrat -> weight 300, var(--font-montserrat)
 *
 * Logos: /public/testimonials/<slug>.png (square works best, shown in a circle)
 * Edit the `testimonials` array below with the real quotes.
 */

const testimonials = [
  {
    company: "Knotch",
    logo: "/Images/knotch.jpeg",
    service: "E-commerce Platform",
    quote:
      "iKRA turned our idea into a fast, beautiful store. Orders went up within the first month, and the team was always a message away.",
    name: "Sagar Thakur",
    role: "Founder, Knotch",
  },
  {
    company: "Celeste",
    logo: "/Images/celeste.jpeg",
    service: "Branding",
    quote:
      "iKRA brought our entire brand vision to life. From the logo, typography and colour palette to stationery, website and software, every detail feels thoughtfully designed and seamlessly connected. They truly understood and built the identity we were struggling to describe. ",
    name: "Kanchan Rajput",
    role: "Creative Director, Celeste",
  },
  {
    company: "Blissfulnest Design Studio",
    logo: "/Images/bds.jpeg",
    service: "Website + Logo",
    quote:
      "Working with iKRA was such a lovely experience. They understood our vision so well and brought it to life through our logo, stationery, and website. We couldn't be happier!",
    name: "Sonia Pathania",
    role: "Owner, Blissfulnest Design Studio",
  },
  {
    company: "Rexory",
    logo: "/Images/rex.png",
    service: "Website Development",
    quote:
      "Clear process, honest timelines and a site that loads instantly. We started getting qualified enquiries from week one.",
    name: "Raghav Asawa",
    role: "Owner, Rexory Studio",
  },
  {
    company: "Keptalive",
    logo: "/Images/keptalive.png",
    service: "E-Commerce Platform",
    quote:
      "iKRA made the entire process feel effortless. They built an e-commerce experience that's easy to navigate, looks great, and makes shopping a pleasure.",
    name: "Shlok Sulhyan",
    role: "Owner, Keptalive",
  },
  {
    company: "Malu Medico Pvt. Ltd.",
    logo: "/Images/malu.jpeg",
    service: "OCR Scanner",
    quote:
      "Our product is complex, but iKRA made the interface simple. They understood exactly what we needed and turned a complex process into a simple, easy-to-use OCR solution. The experience has been great!",
    name: "Brijesh Biyani",
    role: "Owner, Malu Medico Pvt. Ltd.",
  },
  {
    company: "Omkar Education Academy",
    logo: "/Images/omkar.jpeg",
    service: "Logo Design",
    quote:
      "They listened first, then designed. The final identity feels like us, and it works across softwares, social and web.",
    name: "Manju Bajaj",
    role: "Co-founder, Omkar Education Academy",
  },
  {
    company: "Visva Setu Exim",
    logo: "/Images/vse.jpeg",
    service: "Website + Logo",
    quote:
      "Our new website explains our services clearly and builds trust right away. Delivery was on time and communication was excellent.",
    name: "Tilak Munagal",
    role: "Director, Visva Setu Exim",
  },
  {
    company: "MB Auction and Events",
    logo: "/Images/mb.png",
    service: "Auction Software",
    quote:
      "Getting an auction system built is not simple, but they figured it out. The bidding works smoothly, the branding is clean, and everything ties together. Didn't think we'd get this much out of one project, really glad we went with iKRA.",
    name: "Mahesh Baldawa",
    role: "Founder, MB Auction and Events",
  },
];

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

export default function TestimonialsSection() {
  const total = testimonials.length;

  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(0);
  const viewportRef = useRef(null);

  const pages = Math.ceil(total / perView);
  const lastPage = pages - 1;

  // Responsive cards per view: 1 (mobile) / 2 (tablet) / 3 (desktop)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 768 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Keep the page valid when perView changes
  useEffect(() => {
    setPage((p) => clamp(p, 0, Math.ceil(total / perView) - 1));
  }, [perView, total]);

  const goTo = (p) => setPage(clamp(p, 0, lastPage));

  // Last page never shows empty slots: it shows the final `perView` cards
  const offset = Math.min(page * perView, total - perView);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    setDragX(e.clientX - startX.current);
  };

  const endDrag = () => {
    if (!dragging) return;
    const width = viewportRef.current?.offsetWidth || 1;
    const threshold = Math.min(80, width * 0.15);
    if (dragX < -threshold) goTo(page + 1);
    else if (dragX > threshold) goTo(page - 1);
    setDragging(false);
    setDragX(0);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") goTo(page - 1);
    if (e.key === "ArrowRight") goTo(page + 1);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-[#F4F5F6] px-6 py-16 text-[#0B0B0D] sm:px-10 sm:py-20 lg:px-16 lg:py-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* ───────── Header ───────── */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-[var(--font-montserrat)] text-[11px] font-light uppercase tracking-[0.3em] text-[#656B72]">
                Testimonials
              </span>
              <span className="h-px w-16 bg-[#00B8D4] sm:w-24" />
            </div>
            <h2
              id="testimonials-heading"
              className="mt-5 font-[var(--font-barlow)] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Words from <span className="text-[#00B8D4]">our clients</span>
            </h2>
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#0B0B0D] transition-colors duration-300 hover:border-[#00B8D4] hover:text-[#00B8D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8D4] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-black/10 disabled:hover:text-[#0B0B0D]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page === lastPage}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#0B0B0D] transition-colors duration-300 hover:border-[#00B8D4] hover:text-[#00B8D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8D4] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-black/10 disabled:hover:text-[#0B0B0D]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ───────── Carousel ───────── */}
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`-mx-2 mt-10 touch-pan-y select-none overflow-hidden focus-visible:outline-none lg:mt-14 ${dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
        >
          <ul
            className={`flex ${dragging
                ? "transition-none"
                : "transition-transform duration-500 ease-out motion-reduce:transition-none"
              }`}
            style={{
              transform: `translateX(calc(-${offset * (100 / perView)}% + ${dragX}px))`,
            }}
          >
            {testimonials.map((t, i) => {
              const visible = i >= offset && i < offset + perView;
              return (
                <li
                  key={t.company}
                  aria-hidden={!visible}
                  className="shrink-0 px-2"
                  style={{ width: `${100 / perView}%` }}
                >
                  <figure className="flex h-full flex-col rounded-lg border border-black/[0.06] bg-white p-6 transition-colors duration-300 hover:border-[#00B8D4] sm:p-7">
                    {/* Client + service tag */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#F4F5F6]">
                          <Image
                            src={t.logo}
                            alt={`${t.company} logo`}
                            fill
                            sizes="44px"
                            draggable={false}
                            className="object-cover"
                          />
                        </div>
                        <span className="truncate font-[var(--font-montserrat)] text-[11px] font-light uppercase tracking-[0.2em] text-[#0B0B0D]">
                          {t.company}
                        </span>
                      </div>
                    </div>

                    <span className="mt-5 w-fit rounded-full border border-[#00B8D4]/40 px-3 py-1 font-[var(--font-montserrat)] text-[9px] font-light uppercase tracking-[0.2em] text-[#656B72]">
                      {t.service}
                    </span>

                    {/* Quote */}
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-6 h-5 w-5 text-[#00B8D4]"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M9.4 5C5.6 6.6 3 10 3 14.2V19h7v-6.5H6.6c.2-2.4 1.6-4.2 4-5.4L9.4 5zm10 0c-3.8 1.6-6.4 5-6.4 9.2V19h7v-6.5h-3.4c.2-2.4 1.6-4.2 4-5.4L19.4 5z" />
                    </svg>
                    <blockquote className="mt-3 flex-1 font-[var(--font-barlow)] text-[15px] font-medium leading-relaxed text-[#0B0B0D] sm:text-base">
                      {t.quote}
                    </blockquote>

                    {/* Person */}
                    <figcaption className="mt-7 border-t border-black/[0.06] pt-5">
                      <p className="font-[var(--font-barlow)] text-[15px] font-semibold text-[#0B0B0D]">
                        {t.name}
                      </p>
                      <p className="mt-1 font-[var(--font-montserrat)] text-[11px] font-light text-[#656B72]">
                        {t.role}
                      </p>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ───────── Pagination dots ───────── */}
        <div
          role="tablist"
          aria-label="Testimonial pages"
          className="mt-8 flex items-center justify-center gap-2"
        >
          {Array.from({ length: pages }).map((_, i) => {
            const isActive = i === page;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to page ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8D4] ${isActive ? "w-7 bg-[#00B8D4]" : "w-1.5 bg-black/20 hover:bg-black/40"
                  }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}