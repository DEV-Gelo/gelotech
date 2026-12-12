"use client";
import ProfileSidebar from "./ProfileSidebar";
import NavigationRail from "./NavigationRail";
import { useEffect, useRef, useState } from "react";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // State to track the active section
  const [activeSection, setActiveSection] = useState("home");

  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = contentRef.current;

    if (!container) return;

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>("section[id]"),
    );

    const handleScroll = () => {
      const activationPoint = container.getBoundingClientRect().top + 100;

      let currentSection = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = section;
        } else {
          break;
        }
      }

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    container.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // layout structure with sidebar and navigation rail
  return (
    <div className="relative min-h-screen w-full md:h-screen md:min-h-0 md:overflow-hidden sm:px-[15%] md:p-8 lg:p-16">
      <div className="flex min-h-[calc(100vh-2rem)] w-full flex-col overflow-visible md:rounded-lg md:border md:border-border-accent bg-background md:h-full md:min-h-0 md:flex-row md:overflow-hidden py-0.5">
        <div className="flex w-full flex-1 flex-col md:min-h-0 md:flex-row md:overflow-hidden">
          <ProfileSidebar />

          <main
            ref={contentRef}
            className="min-w-0 flex-1 overflow-visible md:min-h-0 md:overflow-y-auto overflow-x-hidden"
          >
            {children}
          </main>
        </div>

        <NavigationRail activeSection={activeSection} />
      </div>

      <span className="mt-4 block text-center text-sm md:absolute md:bottom-2 md:left-1/2 md:mt-0 md:-translate-x-1/2">
        &copy; 2026 Oleg Chychkov. All rights reserved.
      </span>
    </div>
  );
}
