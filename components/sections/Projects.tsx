"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { FaGithub } from "react-icons/fa";
import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "WorkNote",
    description:
      "Work tracker SaaS for maintenance teams with auth, roles and reports.",
    image: "/projects/worknote.jpg",
    technologies: ["Next.js", "Prisma", "Better Auth"],
    liveUrl: "https://www.work-note.website",
    githubUrl: "#",
  },
  {
    title: "Two Sisters Cleaning",
    description: "Professional cleaning services landing page for Winnipeg.",
    image: "/projects/twosisters.jpg",
    technologies: ["Next.js", "MUI", "Framer Motion"],
    liveUrl: "https://www.twosisterss.ca",
    githubUrl: "#",
  },
  {
    title: "GELOTECH",
    description: "Portfolio website for a web development company.",
    image: "/projects/gelotech.png",
    technologies: ["Next.js", "shadcn/ui", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Stautas Dental Clinic",
    description: "Clinic website with appointments and Telegram integration.",
    image: "/projects/status-dental.jpg",
    technologies: ["Next.js", "MUI", "Prisma"],
    liveUrl: "https://www.status-dental-clinic.com.ua/",
    githubUrl: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="flex h-auto flex-col bg-background px-5 py-8"
    >
      {/* SECTION HEADER */}

      <div className="flex flex-col items-start px-5 py-8">
        <div className="flex flex-row items-center gap-3 rounded-full border border-border-accent px-2">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />

          <span className="font-display text-xs tracking-widest text-accent">
            My Projects
          </span>
        </div>

        <h1 className="my-4 text-5xl leading-[1.08] font-semibold tracking-tight text-foreground xl:text-6xl">
          Featured
          <span className="text-accent"> Projects</span>
        </h1>

        <span className="flex flex-row items-center gap-2 text-xl font-michroma text-foreground-muted">
          Real Solutions for Real Business
        </span>
      </div>

      {/* PROJECTS CAROUSEL */}

      <div className="relative w-full px-1">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project, index) => (
              <CarouselItem
                key={index}
                className="basis-full lg:basis-1/2 xl:basis-1/3"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background p-3 transition-colors duration-300 hover:border-border-accent">
                  {/* PROJECT IMAGE */}

                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-background-tertiary">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* PROJECT CONTENT */}

                  <div className="flex flex-1 flex-col px-1 pt-4">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm leading-relaxed text-foreground-muted">
                      {project.description}
                    </p>

                    {/* TECHNOLOGIES */}

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[#993399] px-2.5 py-1 text-xs text-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* PROJECT BUTTONS */}

                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      {/* LIVE DEMO */}

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "flex-1 border-accent bg-transparent text-accent hover:bg-accent hover:text-background",
                        )}
                      >
                        Live Demo
                        <ArrowUpRight size={16} />
                      </a>

                      {/* GITHUB */}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          buttonVariants({ variant: "ghost" }),
                          "flex-1 text-foreground hover:bg-background-tertiary border border-border hover:border-accent",
                        )}
                      >
                        GitHub
                        <FaGithub size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* CAROUSEL NAVIGATION */}

          <CarouselPrevious className="-left-5 border-border bg-background text-foreground hover:bg-accent hover:text-background" />

          <CarouselNext className="-right-5 border-border bg-background text-foreground hover:bg-accent hover:text-background" />
        </Carousel>
      </div>
    </section>
  );
}
