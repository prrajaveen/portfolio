import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const groups = [
  {
    title: "Frontend",
    accent: "#B9A8FF",
    description: "Fast, responsive interfaces that work on every screen size.",
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript", "HTML & CSS"],
    icon: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </>
    ),
  },
  {
    title: "Backend and APIs",
    accent: "#7CE3C4",
    description: "Clean APIs with clear contracts, secure access and well-planned data models.",
    skills: ["Node.js", "REST APIs", "Authentication", "Database design"],
    icon: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
  },
  {
    title: "Cloud and deployment",
    accent: "#FFB48A",
    description: "Apps packaged into containers and released to the cloud without manual steps.",
    skills: ["Docker", "Kubernetes", "CI/CD", "Cloud infrastructure"],
    icon: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  },
  {
    title: "Version control and monitoring",
    accent: "#B9A8FF",
    description: "A clean change history, safe releases and early warning when something breaks.",
    skills: ["Git", "GitHub", "Logging", "Monitoring", "Alerting"],
    icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className={`${sora.className} relative isolate scroll-mt-20 overflow-hidden bg-black px-6 py-24 text-[#FAFAFA]`}
    >
      <div className="pointer-events-none absolute right-[-8rem] top-0 h-[24rem] w-[24rem] rounded-full bg-[#6D5BD0]/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Everything between the browser and production.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            I build the interface, the API behind it, and the pipeline that
            ships it, then keep an eye on it once it&apos;s live.
          </p>
        </div>

        <div className="mt-14 border-t border-white/10">
          {groups.map(({ title, accent, description, skills, icon }) => (
            <div
              key={title}
              className="grid gap-6 border-b border-white/10 py-9 md:grid-cols-[280px_1fr] md:gap-12"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  style={{
                    color: accent,
                    background: `linear-gradient(135deg, ${accent}33, ${accent}0D)`,
                    boxShadow: `inset 0 0 0 1px ${accent}40`,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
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
                <h3 className="text-xl font-semibold">{title}</h3>
              </div>

              <div>
                <p className="max-w-xl text-[#A1A1AA]">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-[#E4E4E7] transition hover:border-white/30 hover:bg-white/10"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};