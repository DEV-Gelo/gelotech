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
    value: "Modern Tech Stack",
    label:
      "Using the latest technologies to build scalable and efficient web applications.",
  },
  {
    icon: Cog,
    value: "Business Automation",
    label:
      "Helping businesses streamline their operations and increase efficiency through custom software solutions.",
  },
  {
    icon: MonitorActivity,
    value: "Performance & Scalability",
    label:
      "Ensuring that applications perform well under load and can scale efficiently.",
  },
  {
    icon: BrainCircuit,
    value: "Continuous Improvement",
    label:
      "Constantly seeking ways to enhance my skills and deliver better solutions.",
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
            <span className="font-display text-xs tracking-widest text-accent">
              Get to know me
            </span>
          </div>
          <h1 className="my-4 text-5xl leading-[1.08] font-semibold tracking-tight text-foreground xl:text-6xl">
            About
            <span className="text-accent"> Me</span>
          </h1>
          <span className="flex flex-row items-center gap-2 text-xl font-michroma">
            Turning Ideas Into Scalable Solutions
          </span>

          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-foreground-muted">
            {`I'm Oleg, a Full-Stack Developer with a passion for building scalable and efficient web applications. With over 3 years of experience in the industry, I have honed my skills in both front-end and back-end development, allowing me to create seamless user experiences and robust server-side solutions. My expertise lies in leveraging modern technologies to turn innovative ideas into reality, ensuring that every project I work on meets the highest standards of quality and performance. I love building useful products, solving complex problems, and continuously learning new technologies.`}
          </p>

          {/* ACTIONS */}

          <div className="w-60 mt-6">
            <a
              href="/resume.pdf"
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
        <h2 className="text-xl font-display font-semibold text-foreground my-2">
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
                <h3 className="text-2xl font-display font-bold">
                  {stat.value}
                </h3>

                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
