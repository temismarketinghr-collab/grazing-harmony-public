import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grazing Harmony — Premium Charcuterie Catering",
  description:
    "Gathered with care. Abundance, by hand. Grazing Harmony crafts artisanal charcuterie cups, signature boards, and grazing tables for tables set with intention.",
  openGraph: {
    title: "Grazing Harmony — Premium Charcuterie Catering",
    description:
      "Artisanal charcuterie cups, signature boards, and grazing tables, gathered with care.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F0E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream font-body text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
