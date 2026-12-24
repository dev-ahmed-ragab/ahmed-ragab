import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Inter, Cairo, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { CosmicCanvas } from "@/components/canvas/CosmicCanvas";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { PostHogProvider } from "@/components/providers/PostHogProvider";
import { JsonLd } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const Footer = dynamic(() =>
  import("@/components/layout/Footer").then((m) => m.Footer)
);
const CosmicAssistantModal = dynamic(() =>
  import("@/components/cosmic/CosmicAssistantModal").then((m) => m.CosmicAssistantModal)
);
import { siteConfig } from "@/config/site";
import "@/styles/globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const currentUrl = `${baseUrl}/${locale}`;

  const title = isArabic ? siteConfig.title.ar : siteConfig.title.en;
  const description = isArabic ? siteConfig.description.ar : siteConfig.description.en;
  const keywords = isArabic ? siteConfig.keywords.ar : siteConfig.keywords.en;

  return {
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords,
    authors: [
      {
        name: siteConfig.name,
        url: baseUrl,
      },
    ],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: currentUrl,
      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        "en-US": `${baseUrl}/en`,
        "ar-EG": `${baseUrl}/ar`,
        "x-default": `${baseUrl}/en`,
      },
    },
    openGraph: {
      title,
      description,
      url: currentUrl,
      siteName: siteConfig.name,
      locale: isArabic ? "ar_EG" : "en_US",
      alternateLocale: isArabic ? ["en_US"] : ["ar_EG"],
      type: "website",
      images: [
        {
          url: `${baseUrl}/assets/og-preview.jpg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${isArabic ? siteConfig.role.ar : siteConfig.role.en}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: siteConfig.socials.twitterHandle,
      images: [`${baseUrl}/assets/og-preview.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    category: "technology",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  // Enable static rendering in Next.js 15
  setRequestLocale(locale);

  const messages = await getMessages();
  const isArabic = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`scroll-smooth ${inter.variable} ${cairo.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-space-950 text-slate-100 antialiased relative selection:bg-nebula-violet/30 selection:text-white">
        <JsonLd locale={locale} />
        <PostHogProvider>
          <ThemeProvider>
            <NextIntlClientProvider messages={messages}>
              {/* Expansive seamless cosmic atmosphere (No rigid grids) */}
              <div className="fixed inset-0 cosmic-atmosphere pointer-events-none z-0" />

              {/* Stardust Canvas Engine */}
              <CosmicCanvas />

              <div className="relative z-10 flex flex-col min-h-screen w-full">
                <Navbar />
                <main className="flex-1 w-full">{children}</main>
                <Footer />
              </div>

              {/* AI Assistant Floating Widget */}
              <CosmicAssistantModal />
            </NextIntlClientProvider>
          </ThemeProvider>
        </PostHogProvider>

        {/* Vercel Web Analytics & Core Web Vitals (Client-Only dynamic) */}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
