const siteUrl = "https://www.gelotech.website/";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Oleg Chychkov",
      url: siteUrl,
      jobTitle: "Web Developer",
      knowsAbout: [
        "Web Development",
        "Website Development",
        "Web Application Development",
        "React",
        "Next.js",
        "TypeScript",
        "SaaS Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "GELOTECH",
      description:
        "Portfolio of Oleg Chychkov, Web Developer specializing in modern web applications and SaaS solutions.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-CA",
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
