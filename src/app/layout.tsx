import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, personJsonLd } from "./lib/seo";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jet",
  display: "swap",
});


const TITLE = "Minhazul Islam Choudhury — DevOps & Full-Stack Engineer";
const DESC =
  "Minhazul Islam Choudhury (Minkha) is a DevOps-focused full-stack engineer from Guwahati, Assam, India — automating multi-server deployments, CI/CD pipelines and Docker Swarm clusters, and shipping apps with Node.js, GraphQL, React & Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Minhazul Islam Choudhury" },
  description: DESC,
  applicationName: "Minhazul Islam Choudhury",
  keywords: [
    "Minhazul Islam Choudhury",
    "Minhazul Choudhury",
    "Minhazul Islam",
    "Minhazul",
    "Minkha",
    "Minhazul Islam Choudhury portfolio",
    "Minhazul Islam Choudhury DevOps",
    "DevOps Engineer Guwahati",
    "Full-Stack Developer Assam",
    "DevOps Engineer India",
    "Docker",
    "Docker Swarm",
    "CI/CD",
    "Node.js",
    "Next.js",
    "GraphQL",
  ],
  authors: [{ name: "Minhazul Islam Choudhury", url: SITE_URL }],
  creator: "Minhazul Islam Choudhury",
  publisher: "Minhazul Islam Choudhury",
  alternates: { canonical: "/" },
  category: "technology",
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "/",
    siteName: "Minhazul Islam Choudhury",
    type: "profile",
    firstName: "Minhazul Islam",
    lastName: "Choudhury",
    username: "minkha-afk",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "DevOps & full-stack engineer automating multi-server deployments and shipping scalable systems.",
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
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d8dbe2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('mic-boot')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('boot')}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
