import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Pepe from "@/components/chatbot/Pepe";
import GlobalDecorations from "@/components/layout/GlobalDecorations";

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
    <html lang="en">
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
