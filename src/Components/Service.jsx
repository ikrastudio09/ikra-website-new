"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    title: "Website Development",
    img: "/Images/website.jpeg",
    dark: false,
    tall: true,
    desc: "We build fast, responsive, and SEO-friendly websites using modern web development practices, clean code, and scalable architectures to support long-term business growth.",
  },
  {
    title: "UI / UX Design",
    img: "/Images/ui.jpeg",
    dark: true,
    tall: false,
    desc: "Designing intuitive UI/UX experiences focused on usability, accessibility, and user engagement.",
  },
  {
    title: "Logo Design",
    img: "/Images/logo.jpeg",
    dark: false,
    tall: true,
    desc: "We create professional logo designs that reflect your brand identity, communicate trust, and remain consistent across digital and print platforms.",
  },
  {
    title: "Graphic Design",
    img: "/Images/graphic.jpeg",
    dark: true,
    tall: false,
    desc: "Visually compelling graphic design for digital and print media that enhances brand recognition and communication.",
  },
  {
    title: "Software Development",
    img: "/Images/software.jpeg",
    dark: false,
    tall: true,
    desc: "We develop custom software solutions tailored to your business needs, combining functionality, scalability, and efficient technology.",
  },
  {
    title: "App Development",
    img: "/Images/app.png",
    dark: false,
    tall: true,
    desc: "We develop custom mobile and web applications with intuitive interfaces, seamless performance, and scalable architecture, delivering innovative app development solutions tailored to your business needs.",
  },
  {
    title: "Social Media Branding",
    img: "/Images/social.png",
    dark: true,
    tall: false,
    desc: "Strategic social media visuals and branding that make your brand stand out, maintain consistency, and connect with your audience.",
  },
  {
    title: "Maintenance & Support",
    img: "/Images/maintain.jpeg",
    dark: true,
    tall: false,
    desc: "We offer ongoing website maintenance and technical support to keep your site secure, updated, and running smoothly.",
  },
];

export default function ServicesMasonry() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="services" className="bg-[#F4F5F6] text-[#0B0B0D] pt-10 pb-14 font-[Barlow] tracking-normal antialiased">
      <div className="max-w-7xl mx-auto px-2 sm:px-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="text-[#656B72] uppercase tracking-[0.25em] text-xs font-[Montserrat]">
              What We Do
            </span>
            <span className="w-16 h-[1px] bg-[#00B8D4]" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-semibold text-[#0B0B0D] tracking-tight">
            Our <span className="text-[#00B8D4]">Services</span>
          </h2>

          <p className="mt-3 mb-8 mx-auto max-w-2xl text-sm sm:text-base text-[#656B72] leading-relaxed font-[Montserrat] font-light">
            From digital experiences to brand identities, we create solutions
            built to make brands stand out.
          </p>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px] auto-rows-[180px] gap-2">
          {services.map((s, i) => (
            <div
              key={i}
              onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              className={`
                group relative rounded-xl overflow-hidden
                ${s.tall ? "row-span-2 lg:row-span-2" : "row-span-1"}
                ${
                  s.dark
                    ? "bg-[#17191D] text-white"
                    : "bg-white text-[#0B0B0D] border border-[#0B0B0D]"
                }
                ${i === 5 ? "order-6 lg:order-0" : ""}
                ${i === 6 ? "order-8 lg:order-0" : ""}
              `}
            >
              {/* IMAGE */}
              {s.img && (
                <div
                  className={`
                    absolute inset-0 z-0 flex items-center justify-center
                    transition-opacity duration-300
                    md:group-hover:opacity-20
                    ${activeIndex === i ? "opacity-0" : ""}
                  `}
                >
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* TITLE */}
              <div
                className={`
                  absolute bottom-4 w-full text-center text-xl z-10
                  transition-opacity duration-300 group-hover:opacity-20
                  ${activeIndex === i ? "opacity-0" : "opacity-100"}
                `}
              >
                {s.title}
              </div>

              {/* HOVER OVERLAY — ORIGINAL BEHAVIOUR RETAINED */}
              <div
                className={`
                  absolute inset-0 z-15
                  ${s.dark ? "bg-black/85 text-white" : "bg-white text-[#0B0B0D]"}
                  px-5 py-6 flex items-center justify-center text-center
                  overflow-y-auto
                  transition-all duration-300 ease-out
                  md:translate-y-full md:group-hover:translate-y-0
                  md:opacity-100
                  ${activeIndex === i ? "opacity-100 translate-y-0" : "opacity-0"}
                `}
              >
                <p className="text-sm lg:text-base leading-relaxed max-w-[90%]">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}