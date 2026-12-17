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

/*
  Layout logic:
  - "Desktop" look  = lg (>=1024px) AND landscape  ->  `lg:landscape:` classes
  - Everything else (phones, tablets, tablets in portrait, e.g. iPad Pro 13)
    uses the mobile image + mobile/tablet sizing.
*/

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-start overflow-hidden bg-[#0B0B0D] pb-20 pt-[70px] sm:pb-24 sm:pt-[80px] md:items-center md:pb-60 md:pt-[2px] lg:landscape:min-h-[90svh] lg:landscape:items-center lg:landscape:pb-16 lg:landscape:pt-[110px]">
      {/* Mobile + tablet (and any portrait screen): public/Images/heromob.png */}
      <Image
        src="/Images/heromob.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom lg:landscape:hidden"
        aria-hidden="true"
      />

      {/* Desktop / landscape laptop: public/Images/hero.png */}
      <Image
        src="/Images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-right lg:landscape:block"
        aria-hidden="true"
      />

      {/* Soft top scrim on phones/tablets so text always stays readable */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-[#0B0B0D]/70 via-[#0B0B0D]/30 to-transparent lg:landscape:hidden"
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className={`${barlow.className} relative z-10 flex w-full max-w-[960px] flex-col items-start px-6 text-white sm:px-10 md:px-16 lg:landscape:px-24`}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-4 sm:gap-5">
          <span
            className={`${montserrat.className} text-[11px] font-light uppercase tracking-[0.3em] text-[#00CFE8] sm:text-xs sm:tracking-[0.35em] md:text-sm`}
          >
            Creative Studio
          </span>
          <span className="hidden h-px w-14 bg-[#92979D]/50 sm:block" />
        </div>

        {/* Headline */}
        <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-white sm:mt-8 sm:text-[2.75rem] md:text-[3.5rem] lg:landscape:text-[clamp(2.25rem,3.6vw,3.5rem)] lg:landscape:leading-[1.08]">
          Creating <span className="text-[#00CFE8]">digital</span>{" "}
          <br className="hidden md:block" />
          experiences that make{" "}
          <br className="hidden md:block" />
          brands <span className="text-[#00CFE8]">impossible to ignore</span>
          <span className="text-[#00CFE8]">.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-5 max-w-[340px] text-base leading-relaxed text-[#92979D] sm:mt-7 sm:max-w-[440px] sm:text-lg md:max-w-[500px] md:text-xl lg:landscape:max-w-[440px] lg:landscape:text-lg">
          Thoughtful design. Intentional development. Digital experiences built
          to leave an impression.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-7 sm:mt-12 lg:landscape:gap-x-12 lg:landscape:gap-y-6">
          {/* Primary: skewed outline button with cyan edge */}
          <Link
            href="/Portfolio"
            className="group relative mr-3 inline-flex items-center focus-visible:outline-none"
          >
            <span className="absolute inset-0 -skew-x-[18deg] border border-white/80 bg-transparent transition-all duration-300 group-hover:border-[#00CFE8] group-hover:bg-[#00CFE8]/10 group-focus-visible:border-[#00CFE8] group-focus-visible:ring-2 group-focus-visible:ring-[#00CFE8]/60" />
            <span
              className={`${montserrat.className} relative z-10 flex items-center gap-3 px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-[#00CFE8] sm:px-9 sm:py-4 sm:text-xs`}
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