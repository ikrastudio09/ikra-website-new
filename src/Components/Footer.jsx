"use client";

import Image from "next/image";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { Phone, Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleScroll = async (target) => {
  let targetPath = "/";
  let targetId = target;

  if (target.includes("#")) {
    const parts = target.split("#");
    targetPath = parts[0] || "/";
    targetId = parts[1];
  }

  if (pathname !== targetPath) {
    await router.push(targetPath, { scroll: false });

    setTimeout(() => {
      scrollToSection(targetId);
    }, 500);
  } else {
    scrollToSection(targetId);
  }
};

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;

  const y = el.getBoundingClientRect().top + window.scrollY - 60;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
};

  return (
    <footer className="bg-[#0B0B0D] text-white font-[Barlow]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 pb-8 border-b border-[#25282D]">

          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="inline-block py-4 mb-6">
              <Image
                src="/Images/ikra.png"
                alt="iKRA Studio Logo"
                height={125}
                width={125}
              />
            </div>

            <p className="text-[#92979D] text-sm leading-relaxed font-[Montserrat] font-light">
              Creating exceptional digital experiences through innovative web
              design and development, where creativity meets performance and
              functionality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-[Barlow]">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                ["Our Products", "products"],
                ["Our Portfolio", "work"],
                ["Testimonials", "testimonials"],
                ["Our Clients", "clients"],
                ["Our Services", "services"],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleScroll(id)}
                    className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-[Barlow]">
              Services
            </h3>

            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => handleScroll("/#work")}
                  className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                >
                  Web Development
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handleScroll("/#products")}
                  className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                >
                  Software Development
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handleScroll("/Product#cricket")}
                  className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                >
                  App Development
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handleScroll("#logo")}
                  className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                >
                  Logo Design
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handleScroll("/#services")}
                  className="text-[#92979D] text-sm font-[Montserrat] font-light hover:text-[#00CFE8] transition-colors duration-300"
                >
                  UI/UX Design
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-[Barlow]">
              Connect
            </h3>

            {/* Social Links */}
            <div className="flex gap-3 mb-6">

              {/* WhatsApp */}
              <a
                href="https://api.whatsapp.com/send/?phone=918983985787&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-[#17191D] border border-[#25282D] rounded-full flex items-center justify-center hover:bg-[#00CFE8] hover:text-[#0B0B0D] hover:border-[#00CFE8] transition-all duration-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-[24px] block translate-y-px" />
              </a>

              {/* Phone */}
              <a
                href="tel:+918983985787"
                className="w-11 h-11 bg-[#17191D] border border-[#25282D] rounded-full flex items-center justify-center hover:bg-[#00CFE8] hover:text-[#0B0B0D] hover:border-[#00CFE8] transition-all duration-300"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/ikra_studio_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-[#17191D] border border-[#25282D] rounded-full flex items-center justify-center hover:bg-[#00CFE8] hover:text-[#0B0B0D] hover:border-[#00CFE8] transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram className="text-[20px]" />
              </a>

              {/* Website */}
              <a
                href="https://ikrastudio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-[#17191D] border border-[#25282D] rounded-full flex items-center justify-center hover:bg-[#00CFE8] hover:text-[#0B0B0D] hover:border-[#00CFE8] transition-all duration-300"
                aria-label="Website"
              >
                <Globe size={20} />
              </a>
            </div>

            <p className="text-[#92979D] text-sm leading-relaxed mb-4 font-[Montserrat] font-light">
              Follow us for style inspiration and latest updates
            </p>

            {/* Contact Info */}
            <ul className="space-y-2 text-sm text-[#92979D] font-[Montserrat] font-light">
              <li>
                <a
                  href="mailto:ikrastudio09@gmail.com"
                  className="hover:text-[#00CFE8] transition-colors duration-300"
                >
                  ikrastudio09@gmail.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+918983985787"
                  className="hover:text-[#00CFE8] transition-colors duration-300"
                >
                  +91 89839 85787
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-[#92979D] text-sm font-[Montserrat] font-light">
            © {new Date().getFullYear()} iKRA Studio. All Rights Reserved
          </p>

          <div className="flex gap-8 font-[Montserrat] font-light">
            <Link
              href="/Terms"
              className="text-[#92979D] text-sm hover:text-white transition-colors duration-300"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/Privacy"
              className="text-[#92979D] text-sm hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;