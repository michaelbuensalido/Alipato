import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import EmberWidget from "@/components/EmberWidget";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

// Display face: Archivo's width axis gives the condensed uppercase headlines.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alipato | Digital Growth & IT Solutions",
  description:
    "Alipato is a digital growth and IT solutions partner building web, SEO/AEO, AI agents and automation for SMBs.",
  icons: {
    icon: [
      {
        url: "/images/logo/alipato_logo.svg?v=3",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        url: "/images/logo/alipato_logo_32.png?v=3",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/logo/alipato_logo_192.png?v=3",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    shortcut: "/images/logo/alipato_logo.svg?v=3",
    apple: "/apple-touch-icon.png?v=3",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${archivo.variable} bg-canvas text-fg font-sans antialiased selection:bg-accent selection:text-canvas flex flex-col min-h-screen`}
      >
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-N7V92XVG"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <SmoothScroll />
        <Navbar />
        {children}
        <EmberWidget />
      </body>
    </html>
  );
}
