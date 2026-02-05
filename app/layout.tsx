import type { Metadata, Viewport } from "next";
import { Playfair_Display, Crimson_Text, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Pepe from "@/components/chatbot/Pepe";
import GlobalDecorations from "@/components/layout/GlobalDecorations";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "El Filibust-Tour-ismo | Jose Rizal's World Travels",
  description:
    "An interactive digital museum exploring Jose Rizal's journeys across Europe, Asia, and the Americas. Discover the travels that shaped the Philippine national hero.",
  keywords: [
    "Jose Rizal",
    "Philippines",
    "history",
    "travel",
    "Europe",
    "digital museum",
    "Noli Me Tangere",
    "El Filibusterismo",
  ],
  authors: [{ name: "El Filibust-Tour-ismo Team" }],
  openGraph: {
    title: "El Filibust-Tour-ismo | Jose Rizal's World Travels",
    description:
      "An interactive digital museum exploring Jose Rizal's journeys across Europe, Asia, and the Americas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${crimsonText.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <GlobalDecorations />
        <Header />
        <main className="flex-1 relative">{children}</main>
        <Footer />
        <Pepe />
      </body>
    </html>
  );
}
