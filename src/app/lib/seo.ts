import { profile } from "./data";

/** Canonical origin. Override with NEXT_PUBLIC_SITE_URL if you add a custom domain. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://minkha-five.vercel.app"
).replace(/\/$/, "");

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      givenName: "Minhazul Islam",
      familyName: "Choudhury",
      alternateName: ["Minhazul Choudhury", "Minhazul Islam", "Minkha"],
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      jobTitle: profile.role,
      description: profile.summary,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guwahati",
        addressRegion: "Assam",
        addressCountry: "IN",
      },
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [
        "DevOps",
        "Docker",
        "Docker Swarm",
        "CI/CD",
        "Nginx",
        "Linux",
        "Google Cloud Platform",
        "Node.js",
        "GraphQL",
        "React",
        "Next.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${profile.name} — ${profile.role}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};
