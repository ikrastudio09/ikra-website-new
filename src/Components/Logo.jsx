import Image from "next/image";

/**
 * iKRA – Logo section (black section)
 * Next.js (JSX) + Tailwind CSS, all styles inline via classes.
 *
 * Fonts (set up once in app/layout.jsx with next/font/google):
 *   Barlow       -> variable: "--font-barlow"
 *   Montserrat   -> weight 300, variable: "--font-montserrat"
 *
 * Put your logo files in /public/logos/ and update the `logos` array below.
 * Set `highlight: true` on the one logo you want to feature.
 */

const logos = [
  { name: "Celeste", src: "/Images/celeste.jpeg", href: "#", highlight: true },
  { name: "Knotch", src: "/Images/knotch.jpeg", href: "#" },
  { name: "The Spice Foundry", src: "/Images/spice.jpeg", href: "#" },
  { name: "Workspace", src: "/Images/ws.jpeg", href: "#" },
  { name: "Devil Scout", src: "/Images/ds.jpeg", href: "#" },
  { name: "Omkar Education Academy", src: "/Images/omkar.jpeg", href: "#" },
  { name: "Blissfulnest Design Studio", src: "/Images/bds.jpeg", href: "#" },
  { name: "Rajput Royals", src: "/Images/Rajput.jpeg", href: "#" },
];

export default function LogoSection() {
  return (
    <section
      id="logo"
      aria-labelledby="logos-heading"
      className="w-full bg-[#0B0B0D] py-16 text-white sm:py-20 lg:py-8"
    >
      {/* Header (padded) */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-4">
            <span className="font-[var(--font-montserrat)] text-[11px] font-light uppercase tracking-[0.3em] text-[#92979D]">
              Trusted By
            </span>
            <span className="h-px w-16 bg-[#00CFE8] sm:w-24" />
          </div>

          {/* Heading */}
          <h2
            id="logos-heading"
            className="mt-5 font-[var(--font-barlow)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Logos That <span className="text-[#00CFE8]">Leave a Mark</span>
          </h2>
        </div>

        {/* CTA – same skewed button, cyan edge */}
        <a
          href="/Portfolio"
          className="group inline-flex w-fit -skew-x-12 items-center border-r-4 border-[#00CFE8] bg-[#17191D] px-8 py-3.5 transition-colors duration-300 hover:bg-[#00CFE8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00CFE8]"
        >
          <span className="inline-flex skew-x-12 items-center gap-3 font-[var(--font-montserrat)] text-[11px] font-light uppercase tracking-[0.3em] text-white transition-colors duration-300 group-hover:text-[#0B0B0D]">
            Our Work
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>

      {/* Logo grid – full width, no side space, no gaps (1px hairline dividers) */}
      <div className="mx-auto mt-12 w-full px-[10px] sm:mt-16 sm:px-[50px]">
        <div className="border-y border-white/[0.06]">
          <ul className="grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
            {logos.map((logo) => (
              <li key={logo.name} className="bg-[#0B0B0D]">
                <a
                  href={logo.href}
                  aria-label={logo.name}
                  className="group relative block aspect-square w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#00CFE8]"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className={`object-cover transition-opacity duration-300 ${logo.highlight ? "opacity-100" : "opacity-90 group-hover:opacity-100"
                      }`}
                  />

                  {/* Cyan top line (sits above the image) */}
                  <span
                    className={`absolute inset-x-0 top-0 z-10 h-px bg-[#00CFE8] transition-opacity duration-300 ${logo.highlight ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}