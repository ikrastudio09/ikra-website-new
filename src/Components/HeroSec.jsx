import Image from "next/image";
import Link from "next/link";
import { Barlow, Montserrat } from "next/font/google";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-[#0B0B0D] pb-16 pt-[110px]">
      {/* Background image: public/Images/hero.png */}
      <Image
        src="/Images/hero.png"
        alt="Hero Section Image"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Left content */}
      <div
        className={`${barlow.className} relative z-10 flex w-full max-w-[960px] flex-col items-start px-6 text-white md:px-16 lg:px-24`}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-5">
          <span
            className={`${montserrat.className} text-[11px] font-light uppercase tracking-[0.35em] text-[#00CFE8] sm:text-xs`}
          >
            Creative Studio
          </span>
          <span className="hidden h-px w-14 bg-[#92979D]/50 sm:block" />
        </div>

        {/* Headline */}
        <h1 className="mt-8 text-[clamp(2.25rem,3.6vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-white">
          Creating <span className="text-[#00CFE8]">digital</span>{" "}
          <br className="hidden md:block" />
          experiences that make{" "}
          <br className="hidden md:block" />
          brands <span className="text-[#00CFE8]">impossible to ignore</span>
          <span className="text-[#00CFE8]">.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-7 max-w-[440px] text-base leading-relaxed text-[#92979D] sm:text-lg">
          Thoughtful design. Intentional development. Digital experiences built
          to leave an impression.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-6">
          {/* Primary: skewed outline button with cyan edge */}
          <Link
            href="/Portfolio"
            className="group relative inline-flex items-center focus-visible:outline-none"
          >
            <span className="absolute inset-0 -skew-x-[18deg] border border-white/80 bg-transparent transition-all duration-300 group-hover:border-[#00CFE8] group-hover:bg-[#00CFE8]/10 group-focus-visible:border-[#00CFE8] group-focus-visible:ring-2 group-focus-visible:ring-[#00CFE8]/60" />
            <span
              className={`${montserrat.className} relative z-10 flex items-center gap-3 px-9 py-4 text-[11px] font-light uppercase tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-[#00CFE8] sm:text-xs`}
            >
              Explore our work
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M2.5 9.5L9.5 2.5M4 2.5h5.5V8" />
              </svg>
            </span>
            <span className="absolute -right-2.5 top-0 h-full w-2.5 -skew-x-[18deg] bg-[#00CFE8] transition-all duration-300 group-hover:-right-3.5 group-hover:w-3.5" />
          </Link>

          {/* Secondary: underlined text link */}
          <a
            href="/Images/brochure.pdf"
            download
            className={`${montserrat.className} group inline-flex items-center gap-3 border-b border-[#92979D] pb-2 text-[11px] font-light uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:border-[#00CFE8] hover:text-[#00CFE8] focus-visible:border-[#00CFE8] focus-visible:text-[#00CFE8] focus-visible:outline-none sm:text-xs`}
          >
            Download brochure
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-[#00CFE8] transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M6 1.5v8M2.5 6.5L6 10l3.5-3.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}