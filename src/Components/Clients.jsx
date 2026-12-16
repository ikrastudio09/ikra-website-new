import Image from "next/image";

/**
 * iKRA – Our Clients section (white section)
 * Next.js (JSX) + Tailwind CSS, all styles inline via classes.
 *
 * Fonts (already set up in app/layout.jsx):
 *   Barlow     -> var(--font-barlow)
 *   Montserrat -> weight 300, var(--font-montserrat)
 *
 * Add each client's logo to /public/clients/ and update the `clients` array.
 * Logos are shown inside a circle (cropped to fit), so square images work best.
 */

const clients = [
  { name: "Celeste", logo: "/Images/celeste.jpeg" },
  { name: "Knotch", logo: "/Images/knotch.jpeg" },
  { name: "Rajput Royals", logo: "/Images/rajput.jpeg" },
  { name: "Rexory", logo: "/Images/rex.png" },
  { name: "Keptalive", logo: "/Images/keptalive.png" },
  { name: "The 101 Shop", logo: "/Images/101.png" },
  { name: "DatagenixAi", logo: "/Images/dg.png" },
  { name: "MB Auction", logo: "/Images/mb.png" },
  { name: "Workspace", logo: "/Images/ws.jpeg" },
  { name: "Devil Scout", logo: "/Images/ds.jpeg" },
  { name: "The Spice Foundry", logo: "/Images/spice.jpeg" },
  { name: "Omkar Education Academy", logo: "/Images/omkar.jpeg" },
  { name: "Blissfulnest Design Studio", logo: "/Images/bds.jpeg" },
  { name: "Maheshwari Premier League", logo: "/Images/mpl.jpeg" },
  { name: "Jain Premier League", logo: "/Images/jpl.png" },
  { name: "Visva Setu Exim", logo: "/Images/vse.jpeg" },
  { name: "Malu Medico Pvt. Ltd.", logo: "/Images/malu.jpeg" },
  { name: "Velanka", logo: "/Images/velanka.jpeg" },
  { name: "Majalekar Cold Storage", logo: "/Images/majalekar.jpeg" },
  { name: "Lord Balaji Associates", logo: "/Images/lba.png" },
];

export default function ClientsSection() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="w-full bg-[#F4F5F6] py-16 text-[#0B0B0D] sm:py-20 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Eyebrow */}
        <div className="flex items-center gap-4">
          <span className="font-[var(--font-montserrat)] text-[11px] font-light uppercase tracking-[0.3em] text-[#656B72]">
            Our Clients
          </span>
          <span className="h-px w-16 bg-[#00B8D4] sm:w-24" />
        </div>

        {/* Heading */}
        <h2
          id="clients-heading"
          className="mt-5 font-[var(--font-barlow)] text-3xl font-semibold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl lg:text-5xl"
        >
          Brands that <span className="text-[#00B8D4]">trust us</span>
        </h2>

        {/* Clients grid */}
        <ul className="mt-10 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 lg:mt-14 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5">
          {clients.map((client) => (
            <li key={client.name}>
              <div className="group flex h-20 items-center rounded-lg border border-black/[0.06] bg-white px-4 transition-colors duration-300 hover:border-[#00B8D4] sm:h-[88px]">
                {/* Logo in circle */}
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#F4F5F6] sm:h-12 sm:w-12">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>

                {/* Divider */}
                <span className="mx-4 h-8 w-px shrink-0 bg-black/10 transition-colors duration-300 group-hover:bg-[#00B8D4]" />

                {/* Name */}
                <span className="min-w-0 flex-1 text-center font-[var(--font-montserrat)] text-[11px] font-light uppercase leading-snug tracking-[0.2em] text-[#0B0B0D]">
                  {client.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}