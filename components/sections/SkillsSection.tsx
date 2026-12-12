"use client";

import {
  siReact,
  siNextdotjs,
  siTypescript,
  siTailwindcss,
  siShadcnui,
  siFramer,
  siMui,
  siPostgresql,
  siSqlite,
  siSupabase,
  siNodedotjs,
  siPrisma,
  siGithub,
  siVercel,
  siGooglecloud,
  siGooglesearchconsole,
  siGoogletagmanager,
  siGoogleanalytics,
  siResend,
} from "simple-icons";

import { Code2, Zap, ShieldCheck } from "lucide-react";

type Technology = {
  name: string;
  icon?: {
    path: string;
    hex: string;
  };
  customIcon?: boolean;
};

type SkillCategory = {
  title: string;
  technologies: Technology[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    technologies: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "UI Libraries",
    technologies: [
      { name: "ShadCN/UI", icon: siShadcnui },
      { name: "MUI", icon: siMui },
      { name: "Framer Motion", icon: siFramer },
    ],
  },
  {
    title: "Backend & Database",
    technologies: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Prisma", icon: siPrisma },
      { name: "Better Auth", customIcon: true },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "SQLite", icon: siSqlite },
      { name: "Supabase", icon: siSupabase },
    ],
  },
  {
    title: "Tools & Integrations",
    technologies: [
      { name: "GitHub", icon: siGithub },
      { name: "Vercel", icon: siVercel },
      { name: "Google Cloud", icon: siGooglecloud },
      { name: "Resend", icon: siResend },
      { name: "GA", icon: siGoogleanalytics },
      { name: "GTM", icon: siGoogletagmanager },
      { name: "GSC", icon: siGooglesearchconsole },
    ],
  },
];

function BrandIcon({ technology }: { technology: Technology }) {
  if (technology.customIcon) {
    return <ShieldCheck size={23} className="text-foreground" />;
  }

  if (!technology.icon) return null;

  return (
    <svg
      role="img"
      aria-label={technology.name}
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0"
      fill={
        technology.name === "GitHub" ? "#ffffff" : `#${technology.icon.hex}`
      }
    >
      <path d={technology.icon.path} />
    </svg>
  );
}

function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <div className="rounded-xl border border-border bg-background p-4 transition-all duration-300 hover:border-border-accent">
      <h3 className="mb-4 text-base font-semibold text-foreground">
        {category.title}
      </h3>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
        {category.technologies.map((technology) => (
          <div
            key={technology.name}
            className="flex min-w-12 flex-col items-center gap-2 font-semibold"
            title={technology.name}
          >
            <BrandIcon technology={technology} />

            <span className="text-center text-[10px] text-foreground-muted">
              {technology.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CodeIllustration() {
  return (
    <div className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center xl:h-full">
      {/* Background decoration */}

      <div className="absolute right-8 top-0 h-64 w-16 rotate-28 bg-linear-to-b from-accent/30 to-transparent blur-sm" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,255,0,0.07),transparent_65%)]" />

      {/* Code editor */}

      <div className="relative z-10 w-full max-w-sm -rotate-2 overflow-hidden rounded-xl border border-border bg-[#111114] shadow-2xl">
        {/* Window header */}

        <div className="flex h-10 items-center gap-2 border-b border-border px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

          <span className="ml-auto text-[10px] text-foreground-muted">
            code.tsx
          </span>
        </div>

        {/* Editor content */}

        <div className="space-y-4 p-5 text-xs">
          <div className="flex gap-4">
            <span className="text-foreground-muted">01</span>
            <span className="text-purple-400">import</span>
            <span className="text-blue-300">React</span>
            <span className="text-foreground">from</span>
            <span className="text-green-400">{`"react"`}</span>
          </div>

          <div className="flex gap-4">
            <span className="text-foreground-muted">02</span>
            <span className="text-purple-400">const</span>
            <span className="text-yellow-300">App</span>
            <span className="text-foreground">= () =&gt; {"{"}</span>
          </div>

          <div className="flex gap-4">
            <span className="text-foreground-muted">03</span>
            <span className="text-purple-400">return</span>
            <span className="text-foreground"> (</span>
          </div>

          <div className="ml-6 flex gap-4">
            <span className="text-foreground-muted">04</span>
            <span className="text-blue-300">&lt;main&gt;</span>
          </div>

          <div className="ml-10 flex gap-4">
            <span className="text-foreground-muted">05</span>
            <span className="text-green-400">&lt;h1&gt;</span>
            <span className="text-foreground">Build something great</span>
          </div>

          <div className="ml-10 flex gap-4">
            <span className="text-foreground-muted">06</span>
            <span className="text-green-400">&lt;/h1&gt;</span>
          </div>

          <div className="ml-6 flex gap-4">
            <span className="text-foreground-muted">07</span>
            <span className="text-blue-300">&lt;/main&gt;</span>
          </div>

          <div className="flex gap-4">
            <span className="text-foreground-muted">08</span>
            <span className="text-foreground">);</span>
          </div>

          <div className="flex gap-4">
            <span className="text-foreground-muted">09</span>
            <span className="text-foreground">{"};"}</span>
          </div>
        </div>
      </div>

      {/* Floating code icon */}

      <div className="absolute bottom-4 right-0 z-20 flex h-16 w-16 items-center justify-center rounded-xl border border-accent bg-background shadow-[0_0_25px_rgba(232,255,0,0.12)]">
        <Code2 size={34} className="text-accent" />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="flex h-auto flex-col justify-center bg-background px-6 py-10 md:px-10"
    >
      <div className="grid flex-1 grid-cols-1 items-center gap-8 xl:grid-cols-[1.5fr_1fr] xl:gap-12">
        {/* LEFT CONTENT */}

        <div className="flex flex-col gap-5">
          {/* Section label */}

          <div className="flex w-fit items-center gap-3 rounded-full border border-border-accent px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />

            <span className="text-xs tracking-widest text-accent">
              My Skills
            </span>
          </div>

          {/* Heading */}

          <div>
            <h2 className="text-5xl font-semibold tracking-tight text-foreground xl:text-6xl">
              Skills & <span className="text-accent">Technologies</span>
            </h2>

            <p className="mt-2 text-xl font-michroma">
              Modern Tools for Modern Solutions
            </p>
          </div>

          {/* Skill categories */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillCategories.map((category) => (
              <SkillCard key={category.title} category={category} />
            ))}
          </div>
        </div>

        {/* RIGHT ILLUSTRATION */}

        <div className="hidden xl:block">
          <CodeIllustration />
        </div>
      </div>

      {/* BOTTOM MESSAGE */}

      <div className="mt-8 flex items-center gap-3 rounded-xl border border-accent/70 bg-background px-4 py-4">
        <Zap size={18} className="shrink-0 fill-accent text-accent" />

        <p className="text-xs font-medium tracking-wide text-accent md:text-sm">
          Clean code. Scalable architecture. Real business value.
        </p>
      </div>
    </section>
  );
}
