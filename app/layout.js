import "./globals.css";
import ClientProviders from "@/components/layout/ClientProviders";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-charcoal font-sans antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
