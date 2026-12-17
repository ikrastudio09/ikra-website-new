"use client";

import { useEffect, useState } from "react";
import { Barlow, Montserrat } from "next/font/google";

/* ------------------------------------------------------------------ */
/*  Fonts: Barlow = headings + main text, Montserrat 300 = labels     */
/* ------------------------------------------------------------------ */
const barlow = Barlow({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    display: "swap",
});
const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["300"],
    display: "swap",
});

/* Set to true if you want the entire page black instead of alternating */
const ALL_BLACK = false;

/* ------------------------------------------------------------------ */
/*  Brand tokens (full class strings so Tailwind can detect them)     */
/* ------------------------------------------------------------------ */
const THEMES = {
    dark: {
        section: "bg-[#0B0B0D] text-white",
        sub: "text-[#92979D]",
        accent: "text-[#00CFE8]",
        card: "bg-[#17191D] border-white/10",
        cardHover: "hover:border-[#00CFE8]",
        chip: "border-white/15 text-[#92979D] hover:border-[#00CFE8] hover:text-white",
        bar: "bg-white/20",
        barActive: "bg-[#00CFE8]",
        btn: "bg-[#00CFE8] text-[#0B0B0D] border-[#00CFE8] hover:bg-white hover:border-white",
        btnOutline:
            "border-[#00CFE8] text-white hover:bg-[#00CFE8] hover:text-[#0B0B0D]",
        link: "text-white border-white/30 hover:text-[#00CFE8] hover:border-[#00CFE8]",
        focus: "focus-visible:outline-[#00CFE8]",
        arrow: "border-white/15 text-white hover:border-[#00CFE8] hover:text-[#00CFE8]",
    },
    light: {
        section: "bg-[#F4F5F6] text-[#0B0B0D]",
        sub: "text-[#656B72]",
        accent: "text-[#00B8D4]",
        card: "bg-white border-black/10",
        cardHover: "hover:border-[#00B8D4]",
        chip: "border-black/15 text-[#656B72] hover:border-[#00B8D4] hover:text-[#0B0B0D]",
        bar: "bg-black/15",
        barActive: "bg-[#00B8D4]",
        btn: "bg-[#00B8D4] text-[#0B0B0D] border-[#00B8D4] hover:bg-[#0B0B0D] hover:text-white hover:border-[#0B0B0D]",
        btnOutline:
            "border-[#00B8D4] text-[#0B0B0D] hover:bg-[#00B8D4] hover:text-[#0B0B0D]",
        link: "text-[#0B0B0D] border-black/30 hover:text-[#00B8D4] hover:border-[#00B8D4]",
        focus: "focus-visible:outline-[#00B8D4]",
        arrow: "border-black/15 text-[#0B0B0D] hover:border-[#00B8D4] hover:text-[#00B8D4]",
    },
};

/* ------------------------------------------------------------------ */
/*  Icons (inline SVG, no extra dependency)                           */
/* ------------------------------------------------------------------ */
const ICONS = {
    gavel: "m14 13-8.5 8.5a2.1 2.1 0 0 1-3-3L11 10M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8",
    bolt: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
    users:
        "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    chart: "M3 3v18h18M7 15l4-4 3 3 5-6",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
    calendar:
        "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    clock: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20",
    sync: "M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7L21 16M16 16h5v5",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    map: "M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    receipt:
        "M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2zM8 8h8M8 12h8",
    snow: "M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7",
    thermo: "M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z",
    box: "M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
    trophy:
        "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3",
    phone:
        "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
    layers: "m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
    target:
        "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    left: "m15 18-6-6 6-6",
    right: "m9 18 6-6-6-6",
};

function Icon({ name, className = "h-5 w-5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d={ICONS[name]} />
        </svg>
    );
}
const PRODUCTS = [
    {
        id: "auction",
        name: "Auction Platform",
        tagline: "Run live auctions without the chaos.",
        description:
            "A real-time auction platform for players, teams and lots. Set budgets, open bidding and show every result on screen the moment it happens.",
        features: [
            { icon: "gavel", title: "Live bidding" },
            { icon: "chart", title: "Purse and budget tracking" },
            { icon: "users", title: "Team and player management" },
            { icon: "layers", title: "Big-screen display mode" },
        ],
        images: [
            { src: "/Images/auction1.jpeg", alt: "Registration Admin Dashboard" },
            { src: "/Images/auction6.jpeg", alt: "Available Players" },
            { src: "/Images/auction5.jpeg", alt: "Player Display" },
            { src: "/Images/auction2.jpeg", alt: "Auction Format and Settings" },
            { src: "/Images/auction3.jpeg", alt: "Auction Teams" },
            { src: "/Images/auction4.jpeg", alt: "Auction teams purse and max bid" },
        ],
        clients: [
            "Jain Premiere League",
            "Maratha Premiere League",
            "Crazy Cricket League",
        ],
    },
    {
        id: "cricket",
        name: "Cricket Scoring Platform",
        tagline: "Every ball, scored and shared live.",
        description:
            "Ball-by-ball scoring built for tournaments of any size. Publish live scorecards, stats and fixtures while the match is still on.",
        features: [
            { icon: "bolt", title: "Fast ball-by-ball scoring" },
            { icon: "trophy", title: "Fixtures and points tables" },
            { icon: "chart", title: "Player and match stats" },
            { icon: "phone", title: "Live scorecards on mobile" },
        ],
        images: [
            { src: "/Images/scoring10.jpeg", alt: "Cricket Scorecard" },
            { src: "/Images/scoring6.jpeg", alt: "Cricket teams" },
            { src: "/Images/scoring8.jpeg", alt: "Cricket Match format and Settings" },
            { src: "/Images/scoring11.jpeg", alt: "Cricket Commentary" },
            { src: "/Images/scoring4.jpeg", alt: "Cricket Statistics" },
            { src: "/Images/scoring5.jpeg", alt: "Cricket Tournament Centre" },
        ],
        clients: [
            "Jain Premiere League",
            "Maheshwari Premiere League",
            "MHSPL",
        ],
    },
    {
        id: "crm",
        name: "CRM Software",
        tagline: "Know every customer. Miss no follow-up.",
        description:
            "Keep leads, conversations and deals in one place. Your team always knows who to call next and what was said last.",
        features: [
            { icon: "target", title: "Lead pipeline" },
            { icon: "users", title: "Customer history" },
            { icon: "bell", title: "Follow-up reminders" },
            { icon: "chart", title: "Sales reports" },
        ],
        images: [
            { src: "/Images/crm1.png", alt: "CRM Dashboard" },
            { src: "/Images/crm5.png", alt: "CRM Renewals" },
            { src: "/Images/crm6.png", alt: "CRM Leads" },
            { src: "/Images/crm7.png", alt: "CRM Clients" },
            { src: "/Images/crm8.png", alt: "CRM Claims" },
            { src: "/Images/crm3.png", alt: "CRM Policies" },
        ],
        clients: [
            "Oil Culture",
            "MMA, Pune",
            "SCT Investments, CSN",
        ],
    },
    {
        id: "calendar",
        name: "Community Calendar",
        tagline: "Bringing communities, culture and connections together.",

        description:
            "A centralized community platform to explore cultural festivals, maintain community directories, access member information and stay updated with important events, celebrations and announcements.",

        features: [
            { icon: "calendar", title: "Community festivals and events" },
            { icon: "users", title: "Community member directory" },
            { icon: "bell", title: "Announcements and updates" },
            { icon: "layers", title: "Community information" },
        ],
        images: [
            { src: "/Images/cal1.jpeg", alt: "Calender Loader" },
            { src: "/Images/cal2.jpeg", alt: "Calender" },
            { src: "/Images/cal3.jpeg", alt: "Calender Festivals" },
            { src: "/Images/cal4.jpeg", alt: "Calender Homepage" },
            { src: "/Images/cal5.jpeg", alt: "Festival Details" },
            { src: "/Images/cal6.jpeg", alt: "Community Directory" },
        ],
        clients: [
            "Maheshwari Yuva Sangathan",
            "Yuva Shakti Foundation",
        ],
    },
    {
        id: "pharma-sfa",
        name: "Pharma SFA",
        tagline: "Field sales, visible from visit to order.",
        description:
            "A sales force automation app for pharma teams. Reps log visits and capture orders in the field while managers track targets in real time.",
        features: [
            { icon: "map", title: "GPS visit check-ins" },
            { icon: "users", title: "Doctor and chemist mapping" },
            { icon: "receipt", title: "Order capture" },
            { icon: "target", title: "Target vs achievement" },
        ],
        images: [
            { src: "/Images/vel1.jpeg", alt: "SFA Dashboard" },
            { src: "/Images/vel5.jpeg", alt: "SFA Executives Visits" },
            { src: "/Images/vel6.jpeg", alt: "SFA Reports" },
            { src: "/Images/vel4.jpeg", alt: "SFA Monthly Entries" },
            { src: "/Images/vel2.jpeg", alt: "SFA Doctors" },
            { src: "/Images/vel3.jpeg", alt: "SFA Returns" },
        ],
        clients: [
            "Velanka Healthcare",
            "Malu Medico Pvt. Ltd.",
        ],
    },
    {
        id: "restaurant",
        name: "Restaurant Management Software",
        tagline: "From table to bill, without the bottlenecks.",
        description:
            "Billing, orders and stock for restaurants in one system. Send orders to the kitchen fast and see the day's sales at a glance.",
        features: [
            { icon: "receipt", title: "Quick billing and POS" },
            { icon: "layers", title: "Table and kitchen orders" },
            { icon: "box", title: "Inventory control" },
            { icon: "chart", title: "Daily sales reports" },
        ],
        images: [
            { src: "/Images/resto4.png", alt: "Restaurant Reports and Analytics" },
            { src: "/Images/resto5.png", alt: "Owner Dashboard" },
            { src: "/Images/resto3.png", alt: "Customer CRM" },
            { src: "/Images/resto7.png", alt: "Restaurant Dashboard" },
            { src: "/Images/resto8.png", alt: "Staff Management" },
            { src: "/Images/resto9.png", alt: "Restaurant Order Management" },
        ],
        clients: [
            "Celeste",
            "Woodhouse",
            "Flavours, CSN",
        ],
    },
    {
        id: "cold-storage",
        name: "Cold Storage Management System",
        tagline: "Every lot, every chamber, under control.",
        description:
            "Manage stock, chambers and rent for cold storage facilities. Know what is stored where, and what each customer owes.",
        features: [
            { icon: "snow", title: "Chamber allocation" },
            { icon: "box", title: "Lot and stock tracking" },
            { icon: "thermo", title: "Temperature monitoring" },
            { icon: "receipt", title: "Rent and billing" },
        ],
        images: [
            { src: "/Images/cs6.jpeg", alt: "Cold Storage Inward" },
            { src: "/Images/cs11.jpeg", alt: "Cold Storage Billing" },
            { src: "/Images/cs12.jpeg", alt: "Cold Storage Reports" },
            { src: "/Images/cs1.jpeg", alt: "Cold Storage Dashboard" },
            { src: "/Images/cs4.jpeg", alt: "Cold Storage Buyer" },
            { src: "/Images/cs5.jpeg", alt: "Cold Storage Chambers" },
        ],
        clients: [
            "Majalekar Cold Storage",
            "The Spice Foundry",
        ],
    },
]

/* ------------------------------------------------------------------ */
/*  Slideshow                                                         */
/* ------------------------------------------------------------------ */
function Slideshow({ images, name, t }) {
    const [i, setI] = useState(0);
    const [paused, setPaused] = useState(false);
    const [failed, setFailed] = useState({});
    const count = images.length;

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (paused || reduce) return;
        const id = setInterval(() => setI((v) => (v + 1) % count), 4500);
        return () => clearInterval(id);
    }, [paused, count]);

    const go = (n) => setI((n + count) % count);

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border ${t.card}`}
                role="group"
                aria-roledescription="carousel"
                aria-label={`${name} screenshots`}
            >
                {images.map((img, n) => (
                    <div
                        key={img.src}
                        className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${n === i ? "opacity-100" : "opacity-0"
                            }`}
                        aria-hidden={n !== i}
                    >
                        {!failed[n] && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={img.src}
                                alt={img.alt}
                                loading={n === 0 ? "eager" : "lazy"}
                                onError={() => setFailed((f) => ({ ...f, [n]: true }))}
                                className="h-full w-full object-cover"
                            />
                        )}
                        {failed[n] && (
                            <div
                                className={`flex h-full w-full items-center justify-center ${montserrat.className} text-sm tracking-[0.15em] ${t.sub}`}
                            >
                                {name} · screen {n + 1}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {images.map((_, n) => (
                        <button
                            key={n}
                            type="button"
                            onClick={() => go(n)}
                            aria-label={`Show screen ${n + 1}`}
                            aria-current={n === i}
                            className={`h-[3px] rounded-full transition-all duration-300 outline-offset-4 focus-visible:outline focus-visible:outline-2 ${t.focus} ${n === i ? `w-10 ${t.barActive}` : `w-5 ${t.bar}`
                                }`}
                        />
                    ))}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => go(i - 1)}
                        aria-label="Previous screen"
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${t.arrow} ${t.focus}`}
                    >
                        <Icon name="left" className="h-4 w-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(i + 1)}
                        aria-label="Next screen"
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${t.arrow} ${t.focus}`}
                    >
                        <Icon name="right" className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Buttons (one style, used everywhere)                              */
/* ------------------------------------------------------------------ */
const btnBase = `inline-flex items-center justify-center rounded-md border px-6 py-3 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${barlow.className}`;

/* ------------------------------------------------------------------ */
/*  Product section                                                   */
/* ------------------------------------------------------------------ */
function ProductSection({ product, index }) {
    const dark = ALL_BLACK ? true : index % 2 === 1; // hero is black, so first product is white
    const t = dark ? THEMES.dark : THEMES.light;
    const imageRight = index % 2 === 1; // first product: image left

    return (
        <section
            id={product.id}
            aria-labelledby={`${product.id}-title`}
            className={`${t.section} scroll-mt-0 py-20 sm:py-12`}
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
                {/* Slideshow */}
                <div className={imageRight ? "lg:order-2" : "lg:order-1"}>
                    <Slideshow images={product.images} name={product.name} t={t} />
                </div>

                {/* Info */}
                <div className={imageRight ? "lg:order-1" : "lg:order-2"}>
                    <h2
                        id={`${product.id}-title`}
                        className={`${barlow.className} text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl`}
                    >
                        {product.name}
                    </h2>
                    <p
                        className={`${barlow.className} mt-4 text-xl font-medium sm:text-2xl ${t.accent}`}
                    >
                        {product.tagline}
                    </p>
                    <p
                        className={`${barlow.className} mt-5 max-w-[56ch] text-base leading-relaxed sm:text-lg ${t.sub}`}
                    >
                        {product.description}
                    </p>

                    {/* Key features */}
                    <h3
                        className={`${montserrat.className} mt-10 text-sm tracking-[0.18em] ${t.sub}`}
                    >
                        Key features
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {product.features.map((f) => (
                            <li
                                key={f.title}
                                className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors duration-200 ${t.card} ${t.cardHover}`}
                            >
                                <span className={t.accent}>
                                    <Icon name={f.icon} />
                                </span>
                                <span className={`${barlow.className} text-[15px] font-medium`}>
                                    {f.title}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {/* Who it's for */}
                    <h3
                        className={`${montserrat.className} mt-10 text-sm tracking-[0.18em] ${t.sub}`}
                    >
                        Trusted by
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {product.clients.map((c) => (
                            <li
                                key={c}
                                className={`${barlow.className} rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${t.chip}`}
                            >
                                {c}
                            </li>
                        ))}
                    </ul>

                    {/* CTAs */}
                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        <a
                            // href={`/products/${product.id}`}
                            href={`/#contact`}
                            className={`${btnBase} ${t.btn} ${t.focus}`}
                        >
                            Request Demo
                        </a>
                        {/* <a
                            href={`/contact?product=${product.id}&type=demo`}
                            className={`${btnBase} ${t.btnOutline} ${t.focus}`}
                        >
                            Request Demo
                        </a> */}
                        {/* <a
                            href="/#contact"
                            className={`${barlow.className} ml-1 border-b pb-0.5 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${t.link} ${t.focus}`}
                        >
                            Get in Touch
                        </a> */}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function ProductsPage() {
    const t = THEMES.dark;

    return (
        <main className={`${barlow.className} bg-[#0B0B0D] antialiased`}>
            {/* Hero */}
            <header
                className={`${barlow.className} relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#0B0B0D] text-white lg:min-h-[700px]`}
            >
                {/* Background image: change the file name to match your image in /public */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 bg-cover bg-[position:75%_center] bg-no-repeat lg:bg-right"
                    style={{
                        backgroundImage: "url('/Images/hero.png')",
                    }}
                />

                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat md:hidden"
                    style={{
                        backgroundImage: "url('/Images/heromob.png')",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent lg:via-[#0B0B0D]/40"
                />

                <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10">
                    {/* Label */}
                    <div className="flex items-center gap-4">
                        <span className="h-px w-10 bg-[#00CFE8]" aria-hidden="true" />
                        <p
                            className={`${montserrat.className} text-sm uppercase tracking-[0.35em] text-white`}
                        >
                            Products
                        </p>
                    </div>

                    {/* Heading */}
                    <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                        Business Products
                        <br />
                        Built for <span className="text-[#00CFE8]">Real Operations</span>
                    </h1>

                    {/* Description */}
                    <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-white sm:text-xl">
                        Industry-ready software solutions that streamline operations, improve
                        efficiency and drive growth and revenue.
                    </p>

                    {/* CTA */}
                    <div className="mt-10">
                        <a
                            href="#auction"
                            className="inline-flex items-center gap-2 bg-[#00CFE8] px-9 py-4 text-[15px] font-semibold text-[#0B0B0D] transition-colors duration-200 [clip-path:polygon(7%_0,100%_0,93%_100%,0_100%)] hover:bg-white focus-visible:bg-white focus-visible:outline-none"
                        >
                            Explore Products
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                                aria-hidden="true"
                            >
                                <path d="M7 17 17 7M8 7h9v9" />
                            </svg>
                        </a>
                    </div>
                </div>
            </header>

            {/* Products */}
            {PRODUCTS.map((p, i) => (
                <ProductSection key={p.id} product={p} index={i} />
            ))}
        </main>
    );
}