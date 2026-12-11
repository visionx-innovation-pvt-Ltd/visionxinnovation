import type { Metadata } from "next";
import { Cairo, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { VisionXProvider } from "@/components/providers/VisionXProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingAiAssistant } from "@/components/ai/FloatingAiAssistant";
import { CinematicBootScreen } from "@/components/ui/CinematicBootScreen";
import { getSiteUrl } from "@/lib/site-url";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VisionX Innovations | Empowering Vision. Enhancing Reality.",
    template: "%s | VisionX Innovations",
  },
  description:
    "International Artificial Intelligence, Software Engineering, Mobile Applications, and Smart Technology Lab transforming ideas into intelligent digital experiences.",
  keywords: [
    "VisionX Innovations",
    "Artificial Intelligence",
    "AI Agents",
    "Smart Glasses",
    "Software Engineering",
    "Next.js Development",
    "AR Solutions",
    "Digital Transformation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
    url: siteUrl,
    siteName: "VisionX Innovations",
    title: "VisionX Innovations — Empowering Vision. Enhancing Reality.",
    description:
      "We don't just build technology. We create what's next. Explore AI, SaaS, Smart Technology, and VisionX Innovation Lab.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionX Innovations | Empowering Vision. Enhancing Reality.",
    description:
      "International AI, Software Development, and Smart Technology company.",
  },
  icons: {
    icon: "/visionx-icon.png",
    shortcut: "/visionx-icon.png",
    apple: "/visionx-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VisionX Innovations",
    slogan: "Empowering Vision. Enhancing Reality.",
    url: siteUrl,
    email: "innovationvisionx@gmail.com",
    description:
      "International Artificial Intelligence, Software Engineering, and Smart Technology company.",
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${cairo.variable} antialiased`}
    >
      <body className="min-h-screen font-sans text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <VisionXProvider>
          <CinematicBootScreen />
          <Navbar />
          <main className="relative min-h-screen pt-20">{children}</main>
          <Footer />
          <FloatingAiAssistant />
        </VisionXProvider>
      </body>
    </html>
  );
}
