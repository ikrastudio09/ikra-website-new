'use client';

// app/page.jsx  (Next.js App Router, JSX, Tailwind)
// Images expected in /public:
//   /public/hero-bg.png            -> hero background (change HERO_BG below if your file is named differently)
//   /public/graphics/*.jpg         -> the 12 graphic designs (same filenames you uploaded)
//   /public/campaigns/*.jpg        -> social media campaign posters
// Visiting cards are built in code (3.5 x 2 in, front + back), edit CARD_SETS below.

import { Barlow, Montserrat } from 'next/font/google';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300'],
  display: 'swap',
});

const HERO_BG = '/Images/hero.png';

/* ---------- Graphics (bento) ----------
   6-col grid on desktop, every tile is 4 rows tall so the grid has no gaps.
   Rows: [wide 3 + square 2 + tall 1] / [square 2 + square 2 + tall + tall] / [square 2 + tall x4] */
const SIZE = {
  wide: 'col-span-2 row-span-3 lg:col-span-3 lg:row-span-4',
  square: 'col-span-2 row-span-4 lg:col-span-2 lg:row-span-4',
  tall: 'col-span-1 row-span-3 lg:col-span-1 lg:row-span-4',
};

const GRAPHICS = [
  { src: '/Images/Wallpaper.jpg', title: 'Life / Death', meta: 'Wallpaper', size: 'wide' },
  { src: '/Images/Porsche.jpg', title: 'Porsche 911', meta: 'Car poster', size: 'square' },
  { src: '/Images/Headphone.jpg', title: 'Wireless Vibe', meta: 'Product ad', size: 'tall' },
  { src: '/Images/nissan.jpg', title: 'Nissan GT-R', meta: 'Car poster', size: 'square' },
  { src: '/Images/mk4.jpg', title: 'MK4 Supra', meta: 'Car poster', size: 'square' },
  { src: '/Images/Movie.jpg', title: 'Touching the Void', meta: 'Movie poster', size: 'tall' },
  { src: '/Images/Magzine.jpg', title: 'Ocean Odyssey', meta: 'Magazine cover', size: 'tall' },
  { src: '/Images/poster.jpg', title: 'Hai Trinh', meta: 'Fashion poster', size: 'square' },
  { src: '/Images/Raze.jpg', title: 'Raze', meta: 'Game poster', size: 'tall' },
  { src: '/Images/stars.jpg', title: 'My Dream of Stars', meta: 'Book cover', size: 'tall' },
  { src: '/Images/Nagi.jpg', title: 'Blue Lock', meta: 'Anime poster', size: 'tall' },
  { src: '/Images/hell.jpg', title: 'Hell Energy', meta: 'Product ad', size: 'tall' },
];

/* ---------- Visiting cards (standard 3.5 x 2 in = 7:4) ---------- */
const CARD_SETS = [
  { brand: 'Kokumi', front: '/Images/kokumib.png', back: '/Images/kokumif.png' },
  { brand: 'Rexory Studio', front: '/Images/rexvf.jpeg', back: '/Images/rexvb.jpeg' },
  { brand: 'Celeste', front: '/Images/cvf.png', back: '/Images/cvb1.png' },
];

/* ---------- Social media campaigns ---------- */
const CAMPAIGNS = [
  {
    name: 'The Mark of Distinction',
    brand: 'knotch',
    ratio: 'aspect-square',
    desc: 'A refined fashion campaign celebrating minimalist style, timeless essentials, and premium everyday wear.',
    posters: ['/Images/knotchig9.jpeg', '/Images/knotchig3.jpeg', '/Images/knotchig4.jpeg', '/Images/knotchig7.jpeg', '/Images/knotchig5.jpeg', '/Images/knotchig1.jpeg'],
  },
  {
    name: 'About Kokumi',
    brand: 'Kokumi',
    ratio: 'aspect-[4/5]',  
    desc: 'A vibrant food branding campaign bringing Japanese comfort, Korean flavours, and Indian soul to life.',
    posters: ['/Images/kig2.jpeg', '/Images/kig1.jpeg', '/Images/kig3.png'],
  },
];

const hideBroken = (e) => {
  e.currentTarget.style.display = 'none';
};

const label = `${montserrat.className} font-light`;

export default function Page() {
  return (
    <main className={`${barlow.className} min-h-screen bg-[#0B0B0D] text-white antialiased`}>
      {/* ================= HERO ================= */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0B0B0D]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        {/* keeps the left side readable over the image */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent md:via-[#0B0B0D]/40" />

        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 md:px-12 lg:px-20">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-[#00CFE8]" />
              <span className={`${label} text-sm tracking-[0.5em] text-white`}>PORTFOLIO</span>
            </div>

            <h1 className="mt-8 text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[88px]">
              Designs that
              <br />
              Build <span className="text-[#00CFE8]">Brands</span>
            </h1>

            <p className="mt-8 max-w-[480px] text-lg font-normal leading-relaxed text-white md:text-xl">
              A collection of visual identities, stationery, campaigns and digital creatives.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#graphics"
                className="inline-flex -skew-x-[20deg] items-center bg-[#00CFE8] px-9 py-4 text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00CFE8]"
              >
                <span className="inline-block skew-x-[20deg] text-base font-semibold">Explore Work ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GRAPHICS BENTO ================= */}
      <section id="graphics" className="bg-[#0B0B0D] px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className={`${label} flex items-center gap-4 text-xs tracking-[0.5em] text-[#92979D]`}>
                <span className="h-px w-8 bg-[#00CFE8]" />
                GRAPHICS
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                Posters, covers and product visuals
              </h2>
            </div>
            <p className="max-w-xs text-base text-[#92979D]">
              Automotive, gaming, publishing and fashion.
            </p>
          </div>

                    <div className="mt-10">
            {(() => {
              const fit = (img) => {
                if (!img.naturalWidth || !img.naturalHeight) return;
                const r = img.naturalWidth / img.naturalHeight;
                const f = img.parentElement;
                f.style.aspectRatio = r;
                f.style.flexGrow = r;
              };

              const renderRow = (row, ri) => (
                <div key={ri} className="flex items-stretch gap-2 md:gap-3">
                  {row.map((g) => {
                    const guess = g.size === 'wide' ? 1.6 : g.size === 'tall' ? 0.65 : 0.8;
                    return (
                      <figure
                        key={g.src}
                        style={{ aspectRatio: guess, flexGrow: guess, flexBasis: 0 }}
                        className="group relative min-w-0 overflow-hidden border border-white/10 bg-[#17191D] transition-colors hover:border-[#00CFE8]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          ref={(el) => {
                            if (el && el.complete) fit(el);
                          }}
                          src={g.src}
                          alt={`${g.title} – ${g.meta}`}
                          loading="lazy"
                          onLoad={(e) => fit(e.currentTarget)}
                          onError={hideBroken}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#0B0B0D]/95 to-transparent p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <p className="text-base font-semibold text-white">{g.title}</p>
                          <p className={`${label} mt-0.5 text-[10px] tracking-[0.3em] text-[#92979D]`}>{g.meta.toUpperCase()}</p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              );

              // laptop / iPad 13: rows of 3 / 4 / 5 (unchanged)
              const desktopRows = [GRAPHICS.slice(0, 3), GRAPHICS.slice(3, 7), GRAPHICS.slice(7)];

              // iPad mini / phones: rows of 2
              const compactRows = [];
              for (let i = 0; i < GRAPHICS.length; i += 2) {
                compactRows.push(GRAPHICS.slice(i, i + 2));
              }

              return (
                <>
                  <div className="hidden space-y-3 lg:block">{desktopRows.map(renderRow)}</div>
                  <div className="space-y-2 md:space-y-3 lg:hidden">{compactRows.map(renderRow)}</div>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ================= VISITING CARDS ================= */}
      <section id="cards" className="border-t border-white/10 bg-[#0B0B0D] px-6 py-14 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1200px]">
          <p className={`${label} flex items-center gap-4 text-xs tracking-[0.5em] text-[#92979D]`}>
            <span className="h-px w-8 bg-[#00CFE8]" />
            VISITING CARDS
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Identity in Every Detail
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CARD_SETS.map((set) => (
              <article
                key={set.brand}
                className="border border-white/10 bg-[#17191D] p-5 transition-colors hover:border-[#00CFE8]"
              >
                <p className={`${label} mb-2 text-[10px] tracking-[0.3em] text-[#92979D]`}>FRONT</p>
                <div className="relative aspect-[7/4] w-full overflow-hidden border border-white/10 bg-[#0B0B0D]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={set.front}
                    alt={`${set.brand} visiting card front`}
                    loading="lazy"
                    onError={hideBroken}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className={`${label} mb-2 mt-5 text-[10px] tracking-[0.3em] text-[#92979D]`}>BACK</p>
                <div className="relative aspect-[7/4] w-full overflow-hidden border border-white/10 bg-[#0B0B0D]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={set.back}
                    alt={`${set.brand} visiting card back`}
                    loading="lazy"
                    onError={hideBroken}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">{set.brand}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOCIAL MEDIA CAMPAIGNS ================= */}
      <section id="campaigns" className="border-t border-white/10 bg-[#0B0B0D] px-6 py-14 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1200px]">
          <p className={`${label} flex items-center gap-4 text-xs tracking-[0.5em] text-[#92979D]`}>
            <span className="h-px w-8 bg-[#00CFE8]" />
            SOCIAL MEDIA CAMPAIGNS
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Campaigns built for the feed
          </h2>

          <div className="mt-14 space-y-16">
            {CAMPAIGNS.map((c, i) => (
              <div key={i} className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
                <div>
                  <p className={`${label} text-[11px] tracking-[0.3em] text-[#92979D]`}>{c.brand.toUpperCase()}</p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">{c.name}</h3>
                  <p className="mt-4 max-w-xs text-base leading-relaxed text-[#92979D]">{c.desc}</p>
                </div>
                <div className="grid grid-cols-3 gap-3 lg:gap-4">
                  {c.posters.map((p) => (
                    <div
                      key={p}
                      className={`group relative ${c.ratio} overflow-hidden border border-white/10 bg-[#17191D] transition-colors hover:border-[#00CFE8]`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p}
                        alt={`${c.name} poster`}
                        loading="lazy"
                        onError={hideBroken}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}