import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { WishlistProvider } from "@/components/Wishlist";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Rose and Blue Kids · Moda infantil con estilo", template: "%s · Rose and Blue Kids" },
  description: site.description,
  openGraph: {
    title: "Rose and Blue Kids · Moda infantil con estilo",
    description: site.description,
    images: [{ url: "/img/hero-coleccion.jpg", width: 2000, height: 1117 }],
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1F2530" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body>
        <WishlistProvider>
          <Ticker />
          <Header />
          {children}
          <Footer />
        </WishlistProvider>
      </body>
    </html>
  );
}
