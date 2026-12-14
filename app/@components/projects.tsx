import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Replace this sample data with your real projects.
const projects = [
  {
    title: "Deploy Dashboard",
    description:
      "Tracks deployments, container health and logs across environments in one place, so the team can see what is running and what failed.",
    stack: ["Next.js", "Node.js", "Docker", "Kubernetes"],
    accent: "#7CE3C4",
    bars: [45, 70, 55, 85, 65, 95],
    live: "#",
    github: "#",
  },
  {
    title: "Orders API",
    description:
      "REST API for an ordering system with token authentication, request validation, rate limiting and documented endpoints.",
    stack: ["Node.js", "REST APIs", "Authentication", "Docker"],
    accent: "#B9A8FF",
    bars: [30, 55, 40, 75, 90, 60],
    live: "#",
    github: "#",
  },
  {
    title: "Team Task Manager",
    description:
      "Full stack task app with projects, assignments and live status updates. Built with a responsive interface that works well on phones.",
    stack: ["React", "Next.js", "Tailwind CSS", "Node.js"],
    accent: "#FFB48A",
    bars: [60, 40, 80, 50, 70, 55],
    live: "#",
    github: "#",
  },
  {
    title: "CI/CD Pipeline Template",
    description:
      "Reusable pipeline that builds, tests and deploys a container to Kubernetes on every push, with alerts when a release fails.",
    stack: ["Git", "GitHub", "Docker", "Kubernetes", "Monitoring"],
    accent: "#B9A8FF",
    bars: [80, 65, 90, 70, 95, 85],
    live: "#",
    github: "#",
  },
];

const ExternalIcon = () => (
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
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GithubIcon = () => (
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
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Preview = ({ accent, bars }) => {
  return (
    <div
      className="relative h-52 overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 0% 0%, ${accent}33 0%, transparent 60%), #08080B`,
      }}
    >
      <div className="absolute inset-x-6 bottom-0 top-8 rounded-t-xl border border-white/10 border-b-0 bg-[#0B0B0F]/90 p-4">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>

        <div className="mt-4 flex items-end justify-between gap-6">
          <div className="w-1/2 space-y-2.5">
            <div className="h-2 w-3/4 rounded-full bg-white/20" />
            <div className="h-2 w-full rounded-full bg-white/10" />
            <div className="h-2 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="flex h-20 w-1/2 items-end gap-2">
            {bars.map((height, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-md"
                style={{
                  height: `${height}%`,
                  background: `linear-gradient(to top, ${accent}33, ${accent})`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section
      id="projects"
      className={`${sora.className} relative isolate scroll-mt-20 overflow-hidden bg-black px-6 py-24 text-[#FAFAFA]`}
    >
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-[#FFB48A]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Things I&apos;ve built and shipped.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A few projects that show how I work across the stack, from the
            interface to the deployment.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map(
            ({ title, description, stack, accent, bars, live, github }) => (
              <article
                key={title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/25"
              >
                <Preview accent={accent} bars={bars} />

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-[#A1A1AA]">
                    {description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#D4D4D8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex gap-3 pt-7">
                    <a
                      href={live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#B9A8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
                    >
                      <ExternalIcon />
                      Live demo
                    </a>
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition hover:border-[#B9A8FF] hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A8FF]"
                    >
                      <GithubIcon />
                      Source code
                    </a>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
};