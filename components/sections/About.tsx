import {
  Download,
  Cog,
  CpuAi,
  BrainCircuit,
  MonitorActivity,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    icon: CpuAi,
    value: "Modern Web Development",
    label:
      "Building responsive, user-friendly websites and web applications with modern technologies and scalable architecture.",
  },
  {
    icon: Cog,
    value: "Business Process Automation",
    label:
      "Developing custom software that replaces repetitive manual tasks, streamlines workflows, and improves operational efficiency.",
  },
  {
    icon: MonitorActivity,
    value: "Performance & Scalability",
    label:
      "Creating reliable applications with clean architecture, optimized performance, and room for future growth.",
  },
  {
    icon: BrainCircuit,
    value: "Continuous Improvement",
    label:
      "Staying up to date with modern technologies and continuously improving solutions to deliver better results.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="flex h-auto flex-col items-center xl:flex-row bg-background gap-10 px-10 py-8"
    >
      {/* HERO CONTENT */}

      <div className="flex flex-1 items-center w-full gap-10 py-8">
        <div className="flex flex-col items-start">
          <div className="flex flex-row items-center gap-3 rounded-full border border-border-accent px-2">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
            <span className="text-xs tracking-widest text-accent">
              Get to know me
            </span>
          </div>
          <h1 className="my-4 text-5xl leading-[1.08] font-semibold tracking-tight text-foreground xl:text-6xl">
            About
            <span className="text-accent"> Me</span>
          </h1>
          <span className="flex flex-row items-center gap-2 text-xl font-michroma">
            Turning Business Ideas Into Custom Digital Solutions
          </span>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted">
            I{"'"}m Oleg, a Full-Stack Developer based in Winnipeg, Canada. I
            specialize in building custom websites, web applications, and
            software solutions that help businesses work smarter and grow. From
            responsive business websites and scalable web applications to custom
            software and workflow automation, I handle both frontend and backend
            development to deliver complete solutions tailored to specific
            business needs. My goal is not just to write code, but to understand
            the problem, find the right technical solution, and build products
            that provide real value.
          </p>

          {/* ACTIONS */}

          <div className="w-60 mt-6">
            <a
              href="/documents/Oleg Chychkov — Full-Stack Web Developer Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="block w-full"
            >
              <Button className="w-full h-10">
                Download CV <Download size={18} />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Approach */}

      <div className="flex flex-1 flex-col w-full ">
        <h2 className="text-xl font-semibold text-foreground my-2">
          My Approach
        </h2>
        <div className="flex flex-col backdrop-blur-sm border border-border rounded-xl overflow-hidden">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 border-border border"
            >
              <stat.icon className="w-6 h-6 text-accent shrink-0" />

              <div>
                <h3 className="text-2xl font-bold">{stat.value}</h3>

                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
