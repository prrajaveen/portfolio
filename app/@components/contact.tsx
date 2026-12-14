"use client";

import { useState } from "react";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Replace these with your real details.
const EMAIL = "your@email.com";
const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

const contactLinks = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    accent: "#B9A8FF",
    icon: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/your-username",
    href: GITHUB_URL,
    accent: "#7CE3C4",
    icon: (
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-username",
    href: LINKEDIN_URL,
    accent: "#FFB48A",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#71717A] outline-none transition focus:border-[#B9A8FF] focus:ring-2 focus:ring-[#B9A8FF]/30";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Opens the visitor's email app with the message filled in.
  // To send without an email app, swap this for a Next.js API route
  // or a form service such as Formspree or EmailJS.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio message from ${form.name}`;
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email app. Press send there to deliver the message.");
  };

  return (
    <section
      id="contact"
      className={`${sora.className} relative isolate scroll-mt-20 overflow-hidden bg-black px-6 pt-24 text-[#FAFAFA]`}
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-[#6D5BD0]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[#FFB48A]/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left: intro and links */}
        <div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Tell me what you&apos;re building and where you need help, whether
            that&apos;s the app, the API or getting it deployed. I usually
            reply within a day.
          </p>

          <ul className="mt-10 space-y-4">
            {contactLinks.map(({ label, value, href, accent, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
                >
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                    style={{
                      color: accent,
                      background: `linear-gradient(135deg, ${accent}33, ${accent}0D)`,
                      boxShadow: `inset 0 0 0 1px ${accent}40`,
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-[#A1A1AA]">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <h3 className="text-xl font-semibold">Send a message</h3>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="text-sm text-[#D4D4D8]">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm text-[#D4D4D8]">
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="text-sm text-[#D4D4D8]">
                What can I help with?
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline and budget."
                className={`${fieldClass} resize-none`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-[#FAFAFA] px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#B9A8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
          >
            Send message
          </button>

          <p className="mt-4 min-h-[1.25rem] text-sm text-[#7CE3C4]" aria-live="polite">
            {status}
          </p>
        </form>
      </div>

      {/* Footer */}
      {/*<div className="mx-auto mt-24 max-w-7xl border-t border-white/10 py-8 text-sm text-[#71717A]">*/}
      {/*  © {new Date().getFullYear()} Praveen. Built with Next.js and Tailwind CSS.*/}
      {/*</div>*/}
    </section>
  );
};