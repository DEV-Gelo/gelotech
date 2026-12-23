"use client";

import { ArrowRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Label } from "@/components/ui/label";

import { Turnstile } from "@marsidev/react-turnstile";

import { useRef, useState, useTransition } from "react";
import { sendContactMessage } from "@/actions/contact";
import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

{
  /* Topic data */
}
const topics = [
  { label: "Web Development", value: "web-development" },
  { label: "Web Design", value: "web-design" },
  { label: "SaaS Development", value: "saas" },
  { label: "Freelance Project", value: "freelance" },
  { label: "Other", value: "other" },
];

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);

  const [turnstileToken, setTurnstileToken] = useState("");

  const [isPending, startTransition] = useTransition();

  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);

  return (
    <section
      id="contact"
      className="relative flex min-h-full flex-col overflow-hidden bg-[url('/Winnipeg_BG.webp')] bg-cover bg-center bg-no-repeat px-[clamp(16px,4vw,40px)] py-[clamp(32px,5vw,64px)] before:absolute before:inset-0 before:bg-linear-to-r before:from-background before:via-background/90 before:to-background/10"
    >
      <div className="grid flex-1 grid-cols-1 gap-10 xl:grid-cols-2 xl:gap-8">
        {/* LEFT CONTENT */}

        <div className="flex flex-col justify-center z-10">
          {/* SECTION LABEL */}

          <div className="mb-5 flex w-fit items-center gap-3 rounded-full border border-border-accent px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />

            <span className="text-xs tracking-widest text-accent">
              {`Let's Connect`}
            </span>
          </div>

          {/* HEADING */}

          <h2 className="text-[clamp(36px,4vw,64px)] leading-[1.05] font-semibold tracking-tight text-foreground">
            Get In <span className="text-accent">Touch</span>
          </h2>

          <p className="mt-3 font-michroma">
            {`Have a project in mind? Let's discuss it!`}
          </p>

          <p className="mt-3 max-w-lg text-base leading-relaxed text-foreground-muted">
            {`I'm always open to new opportunities, freelance projects
            and interesting ideas. Feel free to reach out!`}
          </p>

          {/* CONTACT INFORMATION */}

          <div className="mt-6 flex flex-col items-start gap-3">
            <a
              href="mailto:contact@gelotech.website"
              data-gtm-event="email_click"
              data-gtm-location="contact_section"
              className="flex w-auto items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
            >
              <Mail size={17} className="text-accent" />
              contact@gelotech.website
            </a>

            <div className="flex items-center gap-3 text-sm text-foreground">
              <MapPin size={17} className="text-accent" />
              Winnipeg, Canada
            </div>

            <a
              href="https://www.linkedin.com/in/oleg-chychkov-a63038234/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit my LinkedIn profile"
              data-gtm-event="social_click"
              data-gtm-platform="linkedin"
              data-gtm-location="contact_section"
              className="flex w-auto items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
            >
              <FaLinkedinIn size={17} className="text-accent" />
              linkedin.com/in/oleg-chychkov
            </a>

            <a
              href="https://github.com/DEV-Gelo"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit my GitHub profile"
              data-gtm-event="social_click"
              data-gtm-platform="github"
              data-gtm-location="contact_section"
              className="flex w-auto items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
            >
              <FaGithub size={17} className="text-accent" />
              github.com/DEV-Gelo
            </a>
          </div>
        </div>

        {/* CONTACT FORM */}

        <div className="flex flex-col justify-center z-10">
          <form
            ref={formRef}
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();

              const formData = new FormData(event.currentTarget);

              startTransition(async () => {
                try {
                  const result = await sendContactMessage(
                    { success: false, message: "" },
                    formData,
                  );

                  if (result.success) {
                    setIsSuccessDialogOpen(true);
                    formRef.current?.reset();
                    setTurnstileToken("");
                  } else if (result.message) {
                    const firstError = Object.values(
                      result.errors ?? {},
                    ).flat()[0];

                    toast.error(firstError || result.message);
                  }
                } catch {
                  toast.error("Something went wrong. Please try again later.");
                }
              });
            }}
          >
            {/* HONEYPOT FIELD */}

            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* NAME */}

            <Input
              type="text"
              name="name"
              placeholder="Your Name *"
              required
              className="h-11 border-border bg-background-secondary text-foreground placeholder:text-foreground-muted focus-visible:border-accent focus-visible:ring-accent/20"
            />

            {/* EMAIL */}

            <Input
              type="email"
              name="email"
              placeholder="Your Email *"
              required
              className="h-11 border-border bg-background-secondary text-foreground placeholder:text-foreground-muted focus-visible:border-accent focus-visible:ring-accent/20"
            />

            {/* TOPIC */}
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>

              <Select name="topic" items={topics} defaultValue="other">
                <SelectTrigger
                  id="topic"
                  className="h-11 w-full border-border bg-background-secondary focus:ring-accent/20"
                >
                  <SelectValue className="text-sm" placeholder="Select Topic" />
                </SelectTrigger>

                <SelectContent>
                  {topics.map((topic) => (
                    <SelectItem key={topic.value} value={topic.value}>
                      {topic.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* MESSAGE */}

            <Textarea
              name="message"
              placeholder="Your Message *"
              required
              className="min-h-28 resize-none border-border bg-background-secondary text-foreground placeholder:text-foreground-muted focus-visible:border-accent focus-visible:ring-accent/20"
            />

            {/* TURNSTILE CAPTCHA */}
            <Turnstile
              siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              onSuccess={(token) => setTurnstileToken(token)}
              onExpire={() => setTurnstileToken("")}
              options={{
                theme: "auto",
              }}
            />

            <input
              type="hidden"
              name="cf-turnstile-response"
              value={turnstileToken}
            />

            {/* SUBMIT BUTTON */}

            <Button
              type="submit"
              disabled={isPending || !turnstileToken}
              className="h-11 w-full bg-accent font-semibold text-background hover:bg-accent-hover"
            >
              {isPending ? "Sending..." : "Send Message"}

              {!isPending && <ArrowRight size={16} />}
            </Button>
          </form>
          <Dialog
            open={isSuccessDialogOpen}
            onOpenChange={setIsSuccessDialogOpen}
          >
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-center text-xl">
                  Message sent successfully!
                </DialogTitle>

                <DialogDescription className="text-center">
                  Thank you for reaching out. {`I'll`} get back to you as soon
                  as possible.
                </DialogDescription>
              </DialogHeader>

              <DialogFooter>
                <Button
                  onClick={() => setIsSuccessDialogOpen(false)}
                  className="w-full"
                >
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
