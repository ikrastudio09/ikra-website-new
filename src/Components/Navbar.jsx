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
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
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

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.toLowerCase().startsWith(href.toLowerCase());

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`${barlow.className} sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0D]/80 backdrop-blur-xl`}
    >
      <nav className="mx-auto grid h-18 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-12 lg:px-20">
        {/* ---------- Logo (left) ---------- */}
        <Link href="/" aria-label="Ikra home" className="flex items-center justify-self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Images/ikra.png" alt="iKRA Logo" className="h-9 w-auto md:h-10" />
        </Link>

        {/* ---------- Links (center) ---------- */}
        <ul className="hidden items-center gap-10 md:flex">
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
            className="group hidden -skew-x-[20deg] items-center gap-3 border border-[#00CFE8] px-7 py-3 text-white transition-colors duration-300 hover:bg-[#00CFE8] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00CFE8] md:inline-flex"
          >
            <span
              className={`${label} inline-flex skew-x-[20deg] items-center gap-3 text-[11px] tracking-[0.35em]`}
            >
              CONTACT
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>

          {/* hamburger (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="relative h-10 w-10 md:hidden"
          >
            <span
              className={`absolute left-2 right-2 h-[2px] bg-white transition-all duration-300 ${
                open ? 'top-1/2 rotate-45' : 'top-[14px]'
              }`}
            />
            <span
              className={`absolute left-2 right-2 top-1/2 h-[2px] bg-white transition-opacity duration-300 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-2 right-2 h-[2px] bg-white transition-all duration-300 ${
                open ? 'top-1/2 -rotate-45' : 'bottom-[14px]'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* ---------- Mobile menu ---------- */}
      <div
        className={`fixed inset-x-0 top-20 bottom-0 bg-[#0B0B0D] transition-all duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 pt-6">
          {LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href} className="border-b border-white/10">
                <Link
                  href={l.href}
                  className={`flex items-center gap-4 py-5 text-3xl font-semibold tracking-tight ${
                    active ? 'text-white' : 'text-[#92979D]'
                  }`}
                >
                  {active && <span className="h-[2px] w-6 bg-[#00CFE8]" />}
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="px-6 pt-8">
          <Link
            href="/contact"
            className={`${label} inline-flex border border-[#00CFE8] px-8 py-4 text-xs tracking-[0.35em] text-white`}
          >
            CONTACT →
          </Link>
        </div>
      </div>
    </header>
  );
}