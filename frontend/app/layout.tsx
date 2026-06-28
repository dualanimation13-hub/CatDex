import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import type { Viewport } from "next";

export const metadata: Metadata = {
  title: "CatDex",
  description: "A collectible game inspired by Pokémon GO, but with real cats.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col md:flex-col-reverse">
        {/* On mobile, main content is top and navbar bottom.
            On desktop, navbar is top and main content below. */}
        <main className="flex-1 overflow-x-hidden flex flex-col">
          {children}
          <Footer />
        </main>
        <Navbar />
      </body>
    </html>
  );
}
