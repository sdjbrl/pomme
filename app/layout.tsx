import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pomme - Technologie. Reimaginee.",
    template: "%s | Pomme",
  },
  description:
    "Decouvrez la gamme complete Pomme : smartphones, ordinateurs, tablettes, montres et audio. Design minimaliste, performance exceptionnelle.",
  keywords: [
    "Pomme",
    "smartphone",
    "ordinateur portable",
    "tablette",
    "montre connectee",
    "ecouteurs",
    "technologie",
  ],
  openGraph: {
    title: "Pomme - Technologie. Reimaginee.",
    description:
      "Decouvrez la gamme complete Pomme : smartphones, ordinateurs, tablettes, montres et audio.",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ fontFamily: "var(--font-inter), -apple-system, sans-serif" }}
      >
        <Navbar />
        <main className="flex-1 pt-[44px]" id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
