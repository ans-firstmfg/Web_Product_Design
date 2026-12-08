import type { Metadata } from "next";
import { site } from "@/data/portfolio";
import { themeCSS } from "@/config/theme";
import { Header } from "@/components/interactions";
import "./globals.css";
import { RibbonDefinitions } from "@/components/ribbon-definitions";
export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Veluee — Good design. A little more feeling.",
    template: "%s — Veluee",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: "Veluee — Good design. A little more feeling.",
    description: site.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Veluee — independent designer and creative developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veluee — Good design. A little more feeling.",
    description: site.description,
    images: ["/og-image.png"],
  },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
      </head>
      <body id="top">
        <RibbonDefinitions />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="page-shell">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
