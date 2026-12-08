import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkyStars } from "@/components/layout/sky-stars";
import { routing } from "@/i18n/routing";
import { ScrollProgressProvider } from "@/providers/scroll-progress-provider";
import { ThemeProvider } from "@/providers/theme-provider";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL("https://abdelrhman.online"),

  title: "Abdelrhman Mohamed | Frontend Developer",

  description:
    "Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and Supabase. Explore my projects and modern web development portfolio.",

  keywords: [
    "Abdelrhman Mohamed",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Supabase",
    "Portfolio",
  ],

  authors: [{ name: "Abdelrhman Mohamed" }],
  creator: "Abdelrhman Mohamed",

  openGraph: {
    title: "Abdelrhman Mohamed | Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and Supabase.",
    url: "https://abdelrhman.online",
    siteName: "Abdelrhman Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abdelrhman Mohamed Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Abdelrhman Mohamed | Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and Supabase.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://abdelrhman.online/#person",

  name: "Abdelrhman Mohamed",

  url: "https://abdelrhman.online",

  image: "https://abdelrhman.online/profile.jpg",

  jobTitle: "Frontend Developer",

  description:
    "Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and Supabase.",

  sameAs: [
    "https://github.com/abdelrahmanmohamed-web",
    "https://www.linkedin.com/in/abdelrhman-mohammad-683632337/",
  ],

  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "node.js",
    "express.js",
    "Tailwind CSS",
    "Supabase",
    "HTML",
    "CSS",
    "REST APIs",
    "Git",
    "GitHub",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://abdelrhman.online/#website",

  name: "Abdelrhman Mohamed Portfolio",

  url: "https://abdelrhman.online",

  description:
    "Personal portfolio of Abdelrhman Mohamed, Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and Supabase.",

  inLanguage: "en",

  about: {
    "@id": "https://abdelrhman.online/#person",
  },

  publisher: {
    "@id": "https://abdelrhman.online/#person",
  },
};

const themeInitScript = `
(() => {
  const hour = new Date().getHours();
  const theme =
    hour >= 5 && hour < 7
      ? "sunrise"
      : hour >= 7 && hour < 17
        ? "day"
        : hour >= 17 && hour < 19
          ? "sunset"
          : "night";
  document.documentElement.setAttribute("data-theme", theme);
})();
`;

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-theme="day"
      suppressHydrationWarning
      className={`${bricolage.variable} ${ibmPlexArabic.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Prevent theme FOUC before first paint
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className="min-h-svh w-full">
        <ThemeProvider>
          <NextIntlClientProvider>
            <ScrollProgressProvider>
              <SkyStars />
              <div className="scroll-timeline-scope relative z-10 flex min-h-svh w-full flex-col">
                <Header />
                <div className="flex flex-1 min-h-0 w-full flex-col">
                  {children}
                </div>
                <Footer />
              </div>
            </ScrollProgressProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />

        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </body>
    </html>
  );
}
