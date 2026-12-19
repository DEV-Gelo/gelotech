import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Coffee,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileMenu from "@/components/MobileMenu";

const stats = [
  {
    icon: Code2,
    value: "3+",
    label: "Years Experience",
  },
  {
    icon: BriefcaseBusiness,
    value: "10+",
    label: "Projects Completed",
  },
  {
    icon: Star,
    value: "100%",
    label: "Client Satisfaction",
  },
  {
    icon: Coffee,
    value: "∞",
    label: "Coffee Cups",
  },
];

export default function HomeSection() {
  return (
    <section
      id="home"
      className="flex h-auto flex-col bg-background md:bg-[url('/bg-home1.jpg')] bg-cover bg-fit bg-right px-10 py-8"
    >
      {/* TOP LABEL */}

      <div className="hidden md:flex items-center justify-between border-b border-border pb-5">
        <div className="flex flex-col items-start gap-3 font-michroma text-xs tracking-[0.2em] text-foreground-muted">
          WELCOME TO GELOTECH
          <div className="flex items-center justify-center gap-2 font-michroma text-[8px] text-foreground-muted uppercase">
            <span>WEB DEVELOPMENT</span>
            <span className="text-accent">.</span>
            <span>BUSINESS AUTOMATION</span>
            <span className="text-accent">.</span>
            <span>SAAS</span>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-end lg:hidden z-50">
          <MobileMenu />
        </div>
      </div>

      {/* HERO CONTENT */}

      <div className="flex items-center gap-10 py-8">
        <div className="flex flex-col items-start">
          <div className="flex flex-row items-center gap-3 rounded-full border border-border-accent px-2 ">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
            <span className="text-xs tracking-widest text-accent">
              Available for freelance
            </span>
          </div>
          <h1 className="my-4 text-5xl max-w-xl leading-[1.08] font-semibold tracking-tight text-foreground xl:text-6xl">
            Web Developer in
            <span className="text-accent"> Winnipeg</span>
          </h1>
          <span className="flex flex-row gap-2 font-michroma text-xl max-w-xl">
            {/* <Code2 size={20} strokeWidth={1.7} /> */}
            Full-Stack Developer Building Custom Websites & Web Applications
          </span>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted">
            I help businesses turn ideas into powerful digital solutions. From
            modern websites and custom web applications to business process
            automation and SaaS products, I build scalable software designed to
            improve efficiency and support business growth.
          </p>

          {/* ACTIONS */}

          <div className="mt-6 flex items-center gap-4">
            <a href="#projects">
              <Button variant="secondary">
                Explore Projects
                <ArrowUpRight size={18} />
              </Button>
            </a>

            <a href="#contact">
              <Button>
                {`Let's Talk`}
                <ArrowDownRight size={18} />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Acquisition */}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 w-auto md:bg-background/60 backdrop-blur-sm border border-border rounded-xl overflow-hidden">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 border-border border-b lg:border-r xl:border-b-0 last:border-r-0"
          >
            <stat.icon className="w-6 h-6 text-accent shrink-0" />

            <div>
              <h2 className="text-2xl font-bold">{stat.value}</h2>

              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
