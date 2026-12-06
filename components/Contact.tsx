"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, whatsappLink, MAPS_URL } from "@/lib/site";
import { track } from "@/lib/analytics";

const CONTACT_OPTIONS = [
  {
    id: "phone",
    label: "Call Us",
    value: SITE.phone,
    href: SITE.phoneHref,
    color: "#6b9e2b",
    icon: "phone",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "Chat with our team",
    href: whatsappLink(),
    color: "#25D366",
    icon: "whatsapp",
  },
  {
    id: "email",
    label: "Email Us",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    color: "#3a9bd5",
    icon: "email",
  },
  {
    id: "visit",
    label: "Visit Us",
    value: "Mubarak Market, Bedian Road, Lahore",
    href: MAPS_URL,
    color: "#c9a227",
    icon: "visit",
  },
];

const SERVICES = [
  "Umrah Package",
  "Honeymoon Package",
  "Visa Consultancy",
  "Travel Insurance",
  "Holiday Tour",
  "Air Tickets",
  "Hotel Booking",
  "Consultation",
];

type FormState = {
  name: string;
  phone: string;
  service: string;
  dates: string;
  message: string;
};

// Optional email copy of each enquiry via EmailJS. Set these in the hosting
// env to enable; without them the form still delivers via WhatsApp.
const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

function buildMessage(f: FormState) {
  const details = [
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.service && `Interested in: ${f.service}`,
    f.dates && `Travel dates: ${f.dates}`,
    f.message && `Details: ${f.message}`,
  ].filter(Boolean);
  return ["Hi GTT, I'd like to make an enquiry.", "", ...details].join("\n");
}

function ContactIcon({ id, color }: { id: string; color: string }) {
  if (id === "whatsapp") {
    return <FaWhatsapp size={22} style={{ color }} />;
  }
  if (id === "phone") {
    return <Phone size={22} strokeWidth={1.75} style={{ color }} />;
  }
  if (id === "visit") {
    return <MapPin size={22} strokeWidth={1.75} style={{ color }} />;
  }
  return <Mail size={22} strokeWidth={1.75} style={{ color }} />;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    service: "",
    dates: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [waHref, setWaHref] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const href = whatsappLink(buildMessage(form));
    setWaHref(href);

    // Open WhatsApp synchronously (inside the click) so popup blockers allow it.
    window.open(href, "_blank", "noopener,noreferrer");
    track("generate_lead", {
      form: "contact",
      service: form.service || "unspecified",
    });

    if (EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey) {
      import("@emailjs/browser")
        .then(({ default: emailjs }) =>
          emailjs.send(
            EMAILJS.serviceId!,
            EMAILJS.templateId!,
            { ...form },
            { publicKey: EMAILJS.publicKey! }
          )
        )
        .catch(() => {
          /* WhatsApp is the primary channel; email copy is best-effort. */
        });
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
            Get In Touch
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
            Ready to Plan Your Journey?
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-xl mx-auto">
            Get in touch and we&apos;ll take care of everything from here.
          </p>
        </div>

        {/* Contact option cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {CONTACT_OPTIONS.map((opt) => (
            <a
              key={opt.id}
              href={opt.href}
              target={opt.id !== "phone" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-[#e8e0d0] hover:shadow-md hover:border-[#c9a227] transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${opt.color}18` }}
              >
                <ContactIcon id={opt.id} color={opt.color} />
              </div>
              <p className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-base mb-1">
                {opt.label}
              </p>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs break-all">
                {opt.value}
              </p>
            </a>
          ))}
        </motion.div>

        <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm mb-12">
          <Clock size={15} className="text-[#c9a227] shrink-0" />
          <span>
            Office hours: <strong className="text-[#1a1a2e]">{SITE.hours.office}</strong>
          </span>
        </p>

        {/* Contact form */}
        <motion.div
          className="max-w-2xl mx-auto bg-white rounded-3xl shadow-md border border-[#e8e0d0] p-8 sm:p-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2
                size={52}
                className="text-[#6b9e2b] mx-auto mb-4"
                strokeWidth={1.5}
              />
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-2xl mb-2">
                Almost done, {form.name}!
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm mb-6 max-w-sm mx-auto">
                We&apos;ve opened WhatsApp with your enquiry filled in. Just press
                send and our team will reply shortly.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track="contact_form_retry"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-sm px-6 py-3 rounded-full transition-colors"
              >
                <FaWhatsapp size={18} />
                WhatsApp didn&apos;t open? Tap here
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-1.5">
                    Your Name <span className="text-[#c9a227]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ahmed Khan"
                    className="w-full bg-[#faf7f0] border border-[#e8e0d0] rounded-xl px-4 py-3 text-sm font-[family-name:var(--font-body)] text-[#1a1a2e] placeholder-[#b0a89a] focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-1.5">
                    Phone / WhatsApp <span className="text-[#c9a227]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+92 300 0000000"
                    className="w-full bg-[#faf7f0] border border-[#e8e0d0] rounded-xl px-4 py-3 text-sm font-[family-name:var(--font-body)] text-[#1a1a2e] placeholder-[#b0a89a] focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-1.5">
                  Service Interested In
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-[#faf7f0] border border-[#e8e0d0] rounded-xl px-4 py-3 text-sm font-[family-name:var(--font-body)] text-[#1a1a2e] focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors appearance-none"
                >
                  <option value="">Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Travel dates */}
              <div>
                <label className="block font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-1.5">
                  When are you travelling?{" "}
                  <span className="text-[#7a7a7a] normal-case font-normal">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="dates"
                  value={form.dates}
                  onChange={handleChange}
                  placeholder="e.g. mid-February, 7 nights, 2 adults"
                  className="w-full bg-[#faf7f0] border border-[#e8e0d0] rounded-xl px-4 py-3 text-sm font-[family-name:var(--font-body)] text-[#1a1a2e] placeholder-[#b0a89a] focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-1.5">
                  Message{" "}
                  <span className="text-[#7a7a7a] normal-case font-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your travel plans, dates, group size..."
                  className="w-full bg-[#faf7f0] border border-[#e8e0d0] rounded-xl px-4 py-3 text-sm font-[family-name:var(--font-body)] text-[#1a1a2e] placeholder-[#b0a89a] focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 shadow-md shadow-[#25D366]/20"
              >
                <FaWhatsapp size={18} />
                Send Enquiry on WhatsApp
              </button>
              <p className="text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs">
                Opens WhatsApp with your details filled in, ready to send to our team.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}