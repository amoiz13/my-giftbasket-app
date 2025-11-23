// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Providers from "../components/Providers";
import WhatsAppButton from "../components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "mano – Gift Baskets",
  description: "Homey, personal gift baskets built with love.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <Providers>
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>

          {/* Floating WhatsApp button */}
          <WhatsAppButton />

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
