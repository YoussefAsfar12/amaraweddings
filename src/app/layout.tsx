import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { brand } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maison Amara Weddings | Wedding Planner au Maroc",
  description:
    "Organisation de mariages élégants et sur mesure à Marrakech, Casablanca, Rabat et partout au Maroc.",
  metadataBase: new URL("https://maisonamara.ma"),
  openGraph: {
    title: "Maison Amara Weddings | Wedding Planner au Maroc",
    description:
      "Organisation de mariages élégants et sur mesure à Marrakech, Casablanca, Rabat et partout au Maroc.",
    url: "https://maisonamara.ma",
    siteName: brand.name,
    locale: "fr_MA",
    type: "website",
    images: [
      {
        url: "/images/hero/hero-moroccan-wedding.jpg",
        width: 1200,
        height: 630,
        alt: "Maison Amara Weddings au Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Amara Weddings | Wedding Planner au Maroc",
    description:
      "Organisation de mariages élégants et sur mesure à Marrakech, Casablanca, Rabat et partout au Maroc.",
    images: ["/images/hero/hero-moroccan-wedding.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="min-h-screen bg-ivory font-sans text-brown antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
