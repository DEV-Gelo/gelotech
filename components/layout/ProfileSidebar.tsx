import Image from "next/image";
import { MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import MobileMenu from "@/components/MobileMenu";
import Logo from "../shared/Logo";

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/DEV-Gelo",
    ariaLabel: "Visit my GitHub profile",
    platform: "github",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/oleg-chychkov-a63038234/",
    ariaLabel: "Visit my LinkedIn profile",
    platform: "linkedin",
  },
];

export default function ProfileSidebar() {
  return (
    <aside className="flex h-full w-full md:w-[320px] shrink-0 flex-col items-center rounded-l-lg border-r border-border bg-background-secondary px-8 py-4">
      <div className="flex justify-between md:justify-center items-center w-full">
        <Logo imageSize={50} fontSize="text-2xl" className="gap-2" />
        <div className="flex items-center justify-end md:hidden">
          <MobileMenu />
        </div>
      </div>
      {/* Profile Image */}
      <div className="flex aspect-square max-w-62.5 w-1/2 h-auto items-center justify-center bg-background-secondary mt-2">
        <Image
          src="/Photo.webp"
          alt="Profile Image"
          preload
          fetchPriority="high"
          width={250}
          height={250}
          sizes="(max-width: 768px) 50vw, 250px"
          className="object-cover rounded-lg h-full w-full"
        />
      </div>

      {/* Profile Info */}
      <div className="mt-4 text-center">
        <h2 className="font-display text-3xl font-semibold text-foreground">
          Oleg Chychkov
        </h2>

        <p className="mt-2 font-sans text-md tracking-wide">
          Full-Stack Developer
        </p>
      </div>

      <div className="flex flex-col items-center mt-4 w-full">
        {/* Location */}
        <div className="flex w-full max-w-40 items-center gap-3">
          <MapPin size={20} className="shrink-0 text-primary" />
          <p className="font-sans text-sm text-foreground">Winnipeg, Canada</p>
        </div>

        {/* Email */}
        <div className="flex my-1 w-full max-w-40 items-center gap-3 border-b border-border pb-2">
          <Mail size={20} className="shrink-0 text-primary" />
          <p className="font-sans text-sm text-foreground">
            <a
              href="mailto:hello@gelotech.com"
              data-gtm-event="email_click"
              data-gtm-location="profile_sidebar"
              className="hover:text-accent"
            >
              hello@gelotech.com
            </a>
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex w-full items-center justify-center gap-3 mt-4">
        {socialLinks.map((link, index) => (
          <a
            key={link.platform + index}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.ariaLabel}
            data-gtm-event="social_click"
            data-gtm-platform={link.platform}
            data-gtm-location="profile_sidebar"
            className="text-foreground-muted hover:text-accent transition-colors bg-background-tertiary p-2 rounded-lg"
          >
            <link.icon size={24} />
          </a>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex w-full flex-col gap-3 px-10 md:px-0">
        <a
          href="/resume.pdf"
          target="_blank"
          data-gtm-event="cv_download"
          data-gtm-location="profile_sidebar"
          rel="noreferrer"
        >
          <Button variant="secondary" className="w-full min-h-10">
            Download CV
          </Button>
        </a>
        <a href="#contact">
          <Button className="w-full min-h-10">Contact Me</Button>
        </a>
      </div>
      <div className="flex items-center justify-center gap-2 text-xs font-display font-medium tracking-widest uppercase mt-2">
        <span>BUILD</span>
        <span className="text-accent">.</span>
        <span>AUTOMATE</span>
        <span className="text-accent">.</span>
        <span>GROW</span>
      </div>
    </aside>
  );
}
