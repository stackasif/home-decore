import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/layout/ClientProviders";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: {
    default: "AURELIA HOME — Curated Luxury Home Decor & Living",
    template: "%s | AURELIA HOME",
  },
  description:
    "Thoughtfully curated home decor, artisan ceramics, lighting, rugs, wall art, and timeless accents crafted for warm, refined Indian interiors.",
  keywords: [
    "luxury home decor India",
    "ceramic vases",
    "table lamps",
    "wall art",
    "decorative mirrors",
    "accent furniture",
    "rugs and cushions",
    "Aurelia Home",
  ],
  openGraph: {
    title: "AURELIA HOME — Make Room for Beautiful Living",
    description:
      "Thoughtfully curated pieces that turn everyday spaces into something extraordinary.",
    type: "website",
    locale: "en_IN",
    siteName: "AURELIA HOME",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-ivory text-charcoal font-sans antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
