"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import dynamic from "next/dynamic";

// Load globe directly from GlobeDemo (client-side only)
const World = dynamic(
  () => import("./ui/GlobeDemo").then((mod) => mod.World),
  { ssr: false }
);

const globeConfig = {
  pointSize: 4,
  globeColor: "#17191D",
  showAtmosphere: true,
  atmosphereColor: "#00CFE8",
  atmosphereAltitude: 0.12,
  emissive: "#0B0B0D",
  emissiveIntensity: 0.15,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.65)",
  ambientLight: "#00CFE8",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#ffffff",
  pointLight: "#ffffff",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 21.1458, lng: 79.0882 },
  autoRotate: true,
  autoRotateSpeed: 0.5,
};

const cyan = ["#00CFE8", "#00B8D4", "#5EEAF7"];

const city = {
  nagpur: [21.1458, 79.0882],
  delhi: [28.6139, 77.209],
  dubai: [25.2048, 55.2708],
  london: [51.5072, -0.1276],
  newYork: [40.7128, -74.006],
  sanFrancisco: [37.7749, -122.4194],
  singapore: [1.3521, 103.8198],
  tokyo: [35.6762, 139.6503],
  sydney: [-33.8688, 151.2093],
  paris: [48.8566, 2.3522],
  berlin: [52.52, 13.405],
  saoPaulo: [-23.5505, -46.6333],
  capeTown: [-33.9249, 18.4241],
  toronto: [43.6532, -79.3832],
};

const arc = (order, from, to, arcAlt, i) => ({
  order,
  startLat: city[from][0],
  startLng: city[from][1],
  endLat: city[to][0],
  endLng: city[to][1],
  arcAlt,
  color: cyan[i % cyan.length],
});

const arcs = [
  arc(1, "nagpur", "dubai", 0.15, 0),
  arc(1, "nagpur", "singapore", 0.2, 1),
  arc(1, "nagpur", "london", 0.3, 2),
  arc(2, "nagpur", "newYork", 0.5, 0),
  arc(2, "nagpur", "tokyo", 0.25, 1),
  arc(2, "delhi", "sydney", 0.3, 2),
  arc(3, "nagpur", "sanFrancisco", 0.6, 0),
  arc(3, "london", "paris", 0.1, 1),
  arc(3, "singapore", "sydney", 0.2, 2),
  arc(4, "dubai", "capeTown", 0.3, 0),
  arc(4, "london", "newYork", 0.3, 1),
  arc(4, "nagpur", "berlin", 0.3, 2),
  arc(5, "newYork", "saoPaulo", 0.3, 0),
  arc(5, "toronto", "london", 0.3, 1),
  arc(5, "tokyo", "sanFrancisco", 0.4, 2),
];

const labelCls =
  "font-[var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-[#92979D]";

const fieldCls =
  "mt-2.5 w-full rounded-md border border-white/10 bg-[#0B0B0D] px-4 py-3.5 font-[var(--font-barlow)] text-[15px] font-medium text-white placeholder:text-[#92979D]/60 transition-colors duration-300 hover:border-white/20 focus:border-[#00CFE8] focus:outline-none";

const initial = {
  from_name: "",
  from_email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const formRef = useRef(null);

  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState("idle");

  const onChange = (e) => {
    setValues((v) => ({
      ...v,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (status === "sending" || !formRef.current) return;

    setStatus("sending");

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const ackTemplateId = process.env.NEXT_PUBLIC_EMAILJS_ACK_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !ackTemplateId || !publicKey) {
        throw new Error("EmailJS environment variables are missing.");
      }

      // 1. Send enquiry email to iKRA Studio
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );

      // 2. Send acknowledgement email to the customer
      await emailjs.sendForm(
        serviceId,
        ackTemplateId,
        formRef.current,
        publicKey
      );

      setValues(initial);
      formRef.current.reset();
      setStatus("success");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#0B0B0D] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div>
          <div className="flex items-center gap-6">
            <span className="font-[var(--font-montserrat)] text-xs font-light uppercase tracking-[0.3em] text-white">
              Contact Us
            </span>
            <span className="h-px w-16 bg-[#00CFE8]" />
          </div>

          <h2
            id="contact-heading"
            className="mt-3 font-[var(--font-barlow)] text-4xl font-bold leading-tight tracking-tight sm:text-[2.75rem]"
          >
            Let’s talk about <span className="text-[#00CFE8]">your idea</span>
          </h2>

          <p className="mt-4 max-w-md font-[var(--font-barlow)] text-[15px] font-medium leading-relaxed text-[#92979D]">
            Share a few details and our team will get back to you within one
            working day.
          </p>
        </div>

        {/* Globe + Form */}
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-12">

          {/* Globe */}
          <div
            aria-hidden="true"
            className="relative order-2 h-[22rem] w-full overflow-hidden sm:h-[28rem] lg:order-1 lg:h-[36rem]"
          >
            <div className="absolute inset-0">
              <World data={arcs} globeConfig={globeConfig} />
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="order-1 rounded-lg border border-white/10 bg-[#17191D] p-6 sm:p-8 lg:order-2"
          >
            <div className="grid gap-6">

              <div>
                <label htmlFor="from_name" className={labelCls}>
                  Full Name
                </label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  required
                  autoComplete="name"
                  value={values.from_name}
                  onChange={onChange}
                  placeholder="John Doe"
                  className={fieldCls}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="from_email" className={labelCls}>
                    Email Address
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.from_email}
                    onChange={onChange}
                    placeholder="john@example.com"
                    className={fieldCls}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelCls}>
                    Contact Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={onChange}
                    placeholder="+91 98765 43210"
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelCls}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={onChange}
                  placeholder="Tell us about your idea…"
                  className={`${fieldCls} resize-none`}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex w-fit -skew-x-[20deg] items-stretch pl-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="flex items-center border border-white/50 px-9 py-3 transition-colors duration-300 group-hover:border-[#00CFE8] group-focus-visible:border-[#00CFE8]">
                  <span className="flex skew-x-[20deg] items-center gap-3 font-[var(--font-montserrat)] text-[10px] font-light uppercase tracking-[0.28em] text-white">
                    {sending ? "Sending…" : "Send Message"}

                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 text-[#00CFE8] transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="w-2 bg-[#00CFE8] transition-all duration-300 group-hover:w-3"
                />
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`font-[var(--font-montserrat)] text-[11px] font-light ${
                  status === "error" ? "text-[#92979D]" : "text-[#00CFE8]"
                }`}
              >
                {status === "success" &&
                  "Thanks! We’ll be in touch soon."}

                {status === "error" &&
                  "Something went wrong. Please try again."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}