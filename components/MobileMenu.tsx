"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./shared/Logo";

const menuItems = [
  { name: "Home", href: "#home", number: "01" },
  { name: "About", href: "#about", number: "02" },
  { name: "Projects", href: "#projects", number: "03" },
  { name: "Skills", href: "#skills", number: "04" },
  { name: "Pricing", href: "#pricing", number: "05" },
  { name: "Contact", href: "#contact", number: "06" },
];

// Animation variants
const menuVariants = {
  closed: {
    x: "100%",
    transition: {
      duration: 0.4,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
  open: {
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
};

// Stagger animation
const listVariants = {
  closed: {
    transition: {
      staggerChildren: 0.08,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      delayChildren: 0.35,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  closed: {
    opacity: 0,
    x: 40,
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close menu on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Menu Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        className="relative z-40 flex items-center justify-center p-2 text-foreground lg:hidden"
      >
        <Menu size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-50 flex h-dvh w-full flex-col bg-background p-8 lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <Logo imageSize={50} fontSize="text-2xl" className="gap-2" />

              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex items-center justify-center p-2 text-foreground transition-colors hover:text-accent"
              >
                <X size={28} />
              </button>
            </div>

            {/* Navigation */}
            <motion.nav
              variants={listVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-1 flex-col justify-center"
            >
              <div className="mb-8 text-xs font-medium tracking-[0.3em] text-muted-foreground">
                NAVIGATION
              </div>

              <div className="flex flex-col">
                {menuItems.map((item) => (
                  <motion.a
                    key={item.number}
                    href={item.href}
                    variants={itemVariants}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-border py-5"
                  >
                    <div className="flex items-center gap-5">
                      <span className="text-xs text-accent">{item.number}</span>

                      <span className="font-display text-4xl font-semibold uppercase tracking-wide text-foreground transition-colors duration-300 group-hover:text-accent">
                        {item.name}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={24}
                      className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.nav>

            {/* Footer */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-xs tracking-widest text-muted-foreground">
                  AVAILABLE FOR PROJECTS
                </span>
              </div>

              <p className="text-xs text-muted-foreground">
                © 2026 Gelotech. All rights reserved.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
