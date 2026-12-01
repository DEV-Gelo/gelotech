import { LaptopIcon, Clock, ShieldCheck, Layers3 } from "lucide-react";

const workPrinciples = [
  {
    icon: LaptopIcon,
    title: "Project-Based Pricing",
    description:
      "I work with fixed project-based pricing, so you know the total cost before development begins.",
  },
  {
    icon: Clock,
    title: "No Hourly Rates",
    description:
      "No hourly billing. You get a predictable cost for your project.",
  },
  {
    icon: ShieldCheck,
    title: "No Upfront Payments",
    description:
      "No upfront payments required. You only pay for completed work.",
  },
  {
    icon: Layers3,
    title: "Milestone Payments",
    description:
      "Projects are divided into clear milestones. Payment is made after each completed stage.",
  },
];

export default function HowIWork() {
  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden bg-background px-[clamp(16px,4vw,40px)] py-[clamp(32px,5vw,64px)]"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-40 -z-10 h-125 w-62.5 rotate-35 bg-accent/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 -z-10 h-137.5 w-20 rotate-35 bg-accent/5 blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 xl:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
        {/* Left content */}
        <div className="max-w-xl">
          {/* Label */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-accent/50 px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
            <span className="text-sm font-semibold text-foreground">
              My Approach
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl xl:text-7xl">
            How I <span className="text-accent">Work</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-5 max-w-lg text-xl font-michroma">
            Transparent, flexible and client-focused approach to development.
          </p>

          {/* Accent line */}
          <div className="my-7 h-1 w-16 rounded-full bg-accent" />

          {/* Description */}
          <p className="max-w-lg font-sans text-base leading-relaxed text-foreground-muted">
            I believe in clear communication, honest terms, and delivering real
            value. Here&apos;s how I work:
          </p>
        </div>

        {/* Right cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {workPrinciples.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-background-secondary/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-background-tertiary/90 sm:p-8"
              >
                {/* Icon */}
                <div className="mb-5 text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon size={48} strokeWidth={2.2} aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-base leading-relaxed text-foreground-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
