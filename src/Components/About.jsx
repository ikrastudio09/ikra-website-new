import Image from "next/image";
import { Barlow, Montserrat } from "next/font/google";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-montserrat",
});

const features = [
  {
    title: "Design & Develop",
    text: "Web experiences that work and look exceptional.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6l-6 6 6 6" />
        <path d="M16 6l6 6-6 6" />
        <path d="M14 4l-4 16" />
      </svg>
    ),
  },
  {
    title: "Build Identity",
    text: "Distinct, consistent and memorable brand presence.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l6.5 3.5-2 9L12 19l-4.5-3.5-2-9L12 3z" />
        <path d="M12 12.5v-2" />
        <circle cx="12" cy="9" r="1.3" />
        <path d="M5 21l3.2-3.8" />
      </svg>
    ),
  },
  {
    title: "Create Impact",
    text: "Design-led solutions with promising revenue growth.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
        <path d="M3 12l9 4.5 9-4.5" />
        <path d="M3 16.5L12 21l9-4.5" />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className={`${barlow.variable} ${montserrat.variable} relative w-full bg-[#F4F5F6] px-6 py-20 text-[#0B0B0D] sm:px-10 lg:px-16 lg:py-6`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Label */}
        <div className="flex items-center gap-6">
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-light uppercase tracking-[0.3em] text-[#0B0B0D]">
            About Us
          </span>
          <span className="h-px w-24 bg-[#00B8D4]" />
        </div>

        <div className="mt-10 grid items-center gap-14 lg:mt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* Image with cyan corner brackets */}
          <div className="relative mx-auto w-full max-w-md px-6 py-8 lg:mx-0 lg:max-w-none lg:px-8 lg:py-12">
            {/* top-right bracket */}
            <span className="pointer-events-none absolute right-0 top-0 h-20 w-20 border-r border-t border-[#00B8D4]" />
            {/* bottom-left bracket */}
            <span className="pointer-events-none absolute bottom-0 left-0 h-20 w-20 border-b border-l border-[#00B8D4]" />

            <div
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#17191D]"
              style={{
                clipPath:
                  "polygon(18% 0, 100% 0, 100% 93%, 91% 100%, 0 100%, 0 21%)",
              }}
            >
              {/* Replace with your own image in /public/images/about.jpg */}
              <Image
                src="/Images/About.png"
                alt="Digital Studio Desk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover grayscale"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="font-[family-name:var(--font-barlow)] text-4xl font-bold leading-[1.1] tracking-tight text-[#0B0B0D] sm:text-5xl lg:text-[3.4rem]">
              A Creative Tech Studio
              <br />
              for <span className="text-[#00B8D4]">Modern Brands</span>
            </h2>

            <p className="mt-7 max-w-xl font-[family-name:var(--font-barlow)] text-lg font-medium leading-relaxed text-[#656B72]">
              At iKRA Studio, we focus on designing and building digital experiences that feel functional, and intentional. We work at the intersection of design and code to create websites and visual identities that are both visually refined and technically sound. Our services include website design and development, Software Development, App Development, UI/UX design and branding, with a strong emphasis on usability and performance.
            </p>

            {/* Features */}
            <div className="mt-12 hidden gap-8 sm:grid sm:grid-cols-3 sm:gap-0">
              {features.map((item, i) => (
                <div
                  key={item.title}
                  className={`${
                    i !== 0 ? "sm:border-l sm:border-[#0B0B0D]/10 sm:pl-6" : ""
                  } ${i !== features.length - 1 ? "sm:pr-6" : ""}`}
                >
                  <div className="text-[#0B0B0D]">{item.icon}</div>
                  <h3 className="mt-5 font-[family-name:var(--font-barlow)] text-lg font-semibold text-[#0B0B0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-montserrat)] text-sm font-light leading-relaxed text-[#656B72]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Button */}
            <a
              href="/Product"
              className="group relative mt-12 inline-block"
            >
              {/* cyan edge */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-[6px] bg-[#00B8D4] transition-transform duration-300 group-hover:translate-x-[9px]"
                style={{ clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }}
              />
              <span
                className="relative flex items-center gap-4 bg-[#0B0B0D] px-12 py-4 font-[family-name:var(--font-montserrat)] text-xs font-light uppercase tracking-[0.3em] text-white"
                style={{ clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }}
              >
                Our Work
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#00B8D4] transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12h16" />
                  <path d="M14 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}