import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Houston Construction Services | MBE/SBE/DBE Certified General Contractor",
  description: "Houston Construction Services is a certified MBE, SBE, and DBE general contractor specializing in commercial and government construction projects in Houston, Texas.",
  keywords: "general contractor, Houston, commercial construction, government contractor, MBE, SBE, DBE, Texas construction",
  authors: [{ name: "Ray Gutierrez" }],
  openGraph: {
    title: "Houston Construction Services | MBE/SBE/DBE Certified General Contractor",
    description: "Certified minority-owned general contractor serving Houston with excellence in commercial and government projects.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
