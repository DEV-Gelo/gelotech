"use client";

import {
  House,
  UserRound,
  BriefcaseBusiness,
  Code2,
  Mail,
  DollarSign,
} from "lucide-react";

interface NavigationRailProps {
  activeSection: string;
}

const navigation = [
  { label: "Home", icon: House, id: "home" },
  { label: "About", icon: UserRound, id: "about" },
  { label: "Projects", icon: BriefcaseBusiness, id: "projects" },
  { label: "Skills", icon: Code2, id: "skills" },
  { label: "Pricing", icon: DollarSign, id: "pricing" },
  { label: "Contact", icon: Mail, id: "contact" },
];

export default function NavigationRail({ activeSection }: NavigationRailProps) {
  return (
    <nav className="hidden lg:flex h-full w-16 shrink-0 flex-col rounded-r-lg items-center justify-center gap-4 border-l border-border bg-background-secondary py-6">
      {navigation.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`flex h-12 w-12 items-center justify-center transition-all duration-300 ${
              isActive
                ? "bg-background-tertiary text-accent rounded-md"
                : "text-foreground-muted hover:bg-background-tertiary rounded-md"
            }`}
            aria-label={item.label}
            title={item.label}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon size={21} strokeWidth={1.7} />
          </a>
        );
      })}
    </nav>
  );
}
