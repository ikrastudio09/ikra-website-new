'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Barlow, Montserrat } from 'next/font/google';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300'],
  display: 'swap',
});

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Products', href: '/Product' },
  {
    label: 'Portfolio',
    href: '/Portfolio',
    children: [
      { label: 'Graphics', href: '/Portfolio#graphics' },
      { label: 'Visiting Cards', href: '/Portfolio#cards' },
      { label: 'Campaigns', href: '/Portfolio#campaigns' },
    ],
  },
];

const label = `${montserrat.className} font-light`;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.toLowerCase().startsWith(href.toLowerCase());

  const closeMenu = () => {
    setOpen(false);
    setSubOpen(false);
  };

  // close mobile menu on route change
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // close mobile menu when screen grows to desktop layout
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e) => e.matches && closeMenu();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <header
      className={`${barlow.className} sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0D]/80 backdrop-blur-xl`}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:px-20">
        {/* ---------- Logo (left) ---------- */}
        <Link
          href="/"
          aria-label="Ikra home"
          onClick={closeMenu}
          className="flex items-center justify-self-start"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Images/ikra.png" alt="iKRA Logo" className="h-8 w-auto sm:h-9 lg:h-10" />
        </Link>

        {/* ---------- Links (center, desktop only) ---------- */}
        <ul className="hidden items-center gap-10 lg:flex">
          {LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href} className="group relative">
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex h-20 items-center gap-1.5 text-[15px] font-medium transition-colors duration-300 ${
                    active ? 'text-white' : 'text-[#92979D] hover:text-white'
                  }`}
                >
                  {l.label}
                  {l.children && (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      className="mt-px transition-transform duration-300 group-hover:rotate-180"
                      aria-hidden="true"
                    >
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  )}
                  {/* active / hover line */}
                  <span
                    className={`absolute inset-x-0 bottom-6 h-[1px] origin-left bg-[#00CFE8] transition-transform duration-300 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>

                {/* dropdown */}
                {l.children && (
                  <div className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 translate-y-2 border border-white/10 bg-[#17191D] p-2 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {l.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-4 py-3 text-sm text-[#92979D] transition-colors hover:bg-white/5 hover:text-[#00CFE8]"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* ---------- CTA (right) ---------- */}
        <div className="flex items-center justify-self-end">
          <Link
            href="/#contact"
            className="group hidden -skew-x-[20deg] items-center gap-3 border border-[#00CFE8] px-7 py-3 text-white transition-colors duration-300 hover:bg-[#00CFE8] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00CFE8] lg:inline-flex"
          >
            <span
              className={`${label} inline-flex skew-x-[20deg] items-center gap-3 text-[11px] tracking-[0.35em]`}
            >
              CONTACT
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>

          {/* hamburger (mobile + small tablets) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span
              className={`h-[2px] w-5 bg-white transition-transform duration-300 ${
                open ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[2px] w-5 bg-white transition-opacity duration-300 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-[2px] w-5 bg-white transition-transform duration-300 ${
                open ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* ---------- Mobile dropdown ---------- */}
      <div className="lg:hidden">
        {/* dim overlay – tap to close */}
        <div
          onClick={closeMenu}
          aria-hidden="true"
          className={`absolute inset-x-0 top-full h-screen bg-black/60 transition-opacity duration-300 ${
            open ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        />

        {/* opaque panel */}
        <div
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/10 bg-[#0B0B0D] shadow-2xl shadow-black/60 transition-all duration-300 ${
            open
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <ul className="mx-auto flex max-w-sm flex-col px-6 py-3 text-center">
            {LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href} className="border-b border-white/10 last:border-0">
                  <div className="flex items-center justify-center gap-2">
                    <Link
                      href={l.href}
                      onClick={closeMenu}
                      aria-current={active ? 'page' : undefined}
                      className={`py-4 text-[15px] font-medium tracking-wide transition-colors ${
                        active ? 'text-[#00CFE8]' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {l.label}
                    </Link>

                    {l.children && (
                      <button
                        type="button"
                        onClick={() => setSubOpen((v) => !v)}
                        aria-label="Toggle portfolio links"
                        aria-expanded={subOpen}
                        className="flex h-8 w-8 items-center justify-center text-white/60"
                      >
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 10 10"
                          fill="none"
                          className={`transition-transform duration-300 ${
                            subOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {/* sub links */}
                  {l.children && (
                    <div
                      className={`grid transition-all duration-300 ${
                        subOpen ? 'grid-rows-[1fr] pb-3' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        {l.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={closeMenu}
                            className="block py-2.5 text-[13px] text-[#92979D] transition-colors hover:text-[#00CFE8]"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex justify-center px-6 pb-6 pt-2">
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="inline-flex -skew-x-[20deg] border border-[#00CFE8] px-8 py-3 text-white transition-colors duration-300 active:bg-[#00CFE8] active:text-black"
            >
              <span className={`${label} inline-block skew-x-[20deg] text-[11px] tracking-[0.35em]`}>
                CONTACT →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}