"use client";

import Link from "next/link";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const stack = ["React", "Next.js", "Node.js", "Docker", "Kubernetes", "Git"];

const floaters = [
  { text: "Full Stack Development", icon: "layers", pos: "top-[3%] left-[-10%]", delay: "0s", accent: "#B9A8FF" },
  { text: "API Development", icon: "code", pos: "top-[15%] right-[-12%]", delay: "1.2s", accent: "#7CE3C4" },
  { text: "Cloud Infrastructure", icon: "cloud", pos: "top-[34%] left-[-18%]", delay: "2.1s", accent: "#FFB48A" },
  { text: "Deployment", icon: "upload", pos: "top-[48%] right-[-10%]", delay: "0.6s", accent: "#B9A8FF" },
  { text: "Docker", icon: "package", pos: "top-[62%] left-[-8%]", delay: "1.8s", accent: "#7CE3C4" },
  { text: "Kubernetes", icon: "helm", pos: "bottom-[16%] right-[-6%]", delay: "2.6s", accent: "#FFB48A" },
  { text: "Git", icon: "branch", pos: "bottom-[4%] left-[10%]", delay: "0.9s", accent: "#B9A8FF" },
  { text: "Monitoring", icon: "activity", pos: "bottom-[0%] right-[8%]", delay: "1.5s", accent: "#7CE3C4" },
];

const icons = {
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </>
  ),
  package: (
    <>
      <path d="M16.5 9.4 7.5 4.21M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </>
  ),
  helm: (
    <>
      <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v7M21 7l-6.4 3.5M21 17l-6.4-3.5M12 22v-7M3 17l6.4-3.5M3 7l6.4 3.5" />
    </>
  ),
  branch: (
    <>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
};

const Chip = ({ text, icon, accent, pos, delay }) => {
  return (
    <span
      style={{
        animationDelay: delay,
        boxShadow: `0 14px 36px -14px ${accent}99`,
      }}
      className={`hero-chip md:absolute ${pos} inline-flex rounded-2xl bg-gradient-to-br from-white/25 via-white/5 to-white/10 p-px`}
    >
      <span className="inline-flex items-center gap-3 whitespace-nowrap rounded-[15px] bg-[#0B0B0F]/90 py-2 pl-2 pr-4 text-xs font-medium text-[#F4F4F5] backdrop-blur-xl md:text-sm">
        <span
          className="grid h-8 w-8 place-items-center rounded-xl"
          style={{
            color: accent,
            background: `linear-gradient(135deg, ${accent}33, ${accent}0D)`,
            boxShadow: `inset 0 0 0 1px ${accent}40`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {icons[icon]}
          </svg>
        </span>
        {text}
      </span>
    </span>
  );
};

const DeveloperCartoon = () => {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-auto drop-shadow-[0_30px_60px_rgba(109,91,208,0.35)]"
      role="img"
      aria-label="Cartoon illustration of a developer typing on a laptop"
    >
      <defs>
        <linearGradient id="bgGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1F1B3A" />
          <stop offset="1" stopColor="#050507" />
        </linearGradient>
        <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B9A8FF" />
          <stop offset="1" stopColor="#FFB48A" />
        </linearGradient>
      </defs>

      {/* backdrop */}
      <circle cx="200" cy="200" r="190" fill="url(#bgGlow)" />
      <circle cx="200" cy="200" r="190" fill="none" stroke="#ffffff" strokeOpacity="0.08" />

      {/* sparkles */}
      <g stroke="#B9A8FF" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M70 90v16M62 98h16" />
        <path d="M335 70v12M329 76h12" />
        <path d="M345 215v10M340 220h10" />
      </g>

      {/* hoodie body */}
      <path d="M105 400 C105 322 150 282 200 282 C250 282 295 322 295 400 Z" fill="#6D5BD0" />
      <path d="M170 284 C178 310 222 310 230 284" fill="none" stroke="#5646B5" strokeWidth="6" strokeLinecap="round" />
      <path d="M188 304v26M212 304v26" stroke="#E9E4FF" strokeWidth="3" strokeLinecap="round" />

      {/* arms */}
      <path d="M122 330 C104 305 112 280 132 264" stroke="#6D5BD0" strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M278 330 C296 305 288 280 268 264" stroke="#6D5BD0" strokeWidth="24" strokeLinecap="round" fill="none" />

      {/* neck */}
      <rect x="186" y="190" width="28" height="96" rx="12" fill="#E7A97F" />

      {/* ears + head */}
      <circle cx="146" cy="156" r="10" fill="#F2B88F" />
      <circle cx="254" cy="156" r="10" fill="#F2B88F" />
      <circle cx="200" cy="152" r="55" fill="#F2B88F" />

      {/* hair */}
      <path
        d="M145 144 C138 96 170 80 202 80 C236 80 264 100 255 144 C242 122 222 116 200 118 C178 116 158 124 145 144 Z"
        fill="#2B2140"
      />
      <path d="M176 84 C170 66 190 58 200 70 C208 60 226 66 222 84 Z" fill="#2B2140" />

      {/* glasses */}
      <g fill="#ffffff" fillOpacity="0.18" stroke="#2B2140" strokeWidth="4">
        <rect x="160" y="141" width="38" height="30" rx="11" />
        <rect x="202" y="141" width="38" height="30" rx="11" />
      </g>
      <path d="M198 154h4" stroke="#2B2140" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="156" r="4.5" fill="#2B2140" />
      <circle cx="222" cy="156" r="4.5" fill="#2B2140" />
      <circle cx="182" cy="154" r="1.4" fill="#fff" />
      <circle cx="224" cy="154" r="1.4" fill="#fff" />

      {/* cheeks + smile */}
      <circle cx="166" cy="180" r="6" fill="#FF9C8A" opacity="0.55" />
      <circle cx="234" cy="180" r="6" fill="#FF9C8A" opacity="0.55" />
      <path d="M184 182 Q200 197 216 182" fill="none" stroke="#2B2140" strokeWidth="4" strokeLinecap="round" />

      {/* laptop (back of lid facing us) */}
      <rect x="100" y="256" width="200" height="118" rx="14" fill="#D5CEF5" />
      <rect x="100" y="256" width="200" height="118" rx="14" fill="none" stroke="#ffffff" strokeOpacity="0.5" />
      <circle cx="200" cy="315" r="13" fill="url(#screenGlow)" />
      <rect x="82" y="372" width="236" height="16" rx="8" fill="#9E92D6" />

      {/* hands */}
      <circle cx="132" cy="262" r="12" fill="#F2B88F" />
      <circle cx="268" cy="262" r="12" fill="#F2B88F" />
    </svg>
  );
};

export const Hero = () => {
  return (
    <section
      id="home"
      className={`${sora.className} relative isolate overflow-hidden bg-[#000000] text-[#FAFAFA] min-h-screen flex items-center`}
    >
      <style>{`
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes hero-pulse {
          0% { box-shadow: 0 0 0 0 rgba(124,227,196,.6); }
          100% { box-shadow: 0 0 0 10px rgba(124,227,196,0); }
        }
        .hero-float { animation: hero-float 6s ease-in-out infinite; }
        @media (min-width: 768px) { .hero-chip { animation: hero-float 6s ease-in-out infinite; } }
        .hero-pulse { animation: hero-pulse 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-chip, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ambient light */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-[#6D5BD0]/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10rem] right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#FFB48A]/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-2 lg:gap-8 lg:pt-24">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#D4D4D8] backdrop-blur">
            <span className="hero-pulse h-2.5 w-2.5 rounded-full bg-[#7CE3C4]" />
            Available for freelance and full-time roles
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Praveen. I build full stack apps and ship them to production.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Full stack developer who designs APIs, builds fast interfaces and handles deployment with Docker and Kubernetes, with monitoring in place so everything keeps running.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="rounded-full bg-[#FAFAFA] px-7 py-3.5 text-sm font-semibold text-[#000000] transition hover:bg-[#B9A8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
            >
              View my projects
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-[#FAFAFA] transition hover:border-[#B9A8FF] hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
            >
              Contact me
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5">
            {stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-[#D4D4D8]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <div className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-lg">
          <div className="hero-float">
            <DeveloperCartoon />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:block">
            {floaters.map((item) => (
              <Chip key={item.text} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};