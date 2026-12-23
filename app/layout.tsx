import type { Metadata } from "next";
import { Inter, Montserrat, Michroma } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/json-ld";
import { cn } from "@/lib/utils";
import { GoogleTagManager } from "@next/third-parties/google";
import { Toaster } from "@/components/ui/sonner";

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.gelotech.website/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "GELOTECH | Oleg Chychkov — Web Developer",
    template: "%s | GELOTECH",
  },

  description:
    "I'm Oleg Chychkov, a Web Developer specializing in modern web applications, SaaS solutions, and digital experiences for businesses.",

  applicationName: "GELOTECH",

  authors: [{ name: "Oleg Chychkov" }],

  creator: "Oleg Chychkov",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Oleg Chychkov",
    "GELOTECH",
    "Web Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Website Development",
    "Web Application Development",
    "Custom Website Development",
    "Custom Web Application Development",
    "Business Website Development",
    "SaaS Development",
  ],

  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: "GELOTECH",
    title: "GELOTECH | Oleg Chychkov — Web Developer",
    description:
      "Modern web applications, SaaS solutions, and digital experiences for businesses.",
    images: [
      {
        url: "/OGimage.jpeg",
        width: 1200,
        height: 630,
        alt: "GELOTECH — Oleg Chychkov Web Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "GELOTECH | Oleg Chychkov — Web Developer",
    description:
      "Modern web applications, SaaS solutions, and digital experiences for businesses.",
    images: ["/OGimage.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", montserrat.variable)}>
      <GoogleTagManager gtmId="GTM-K4N3MZSC" />
      <body className={`${inter.variable} ${michroma.variable}`}>
        <JsonLd />
        <Toaster position="bottom-right" richColors />
        {children}
      </body>
    </html>
  );
}
