import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { getCategories } from "@/lib/api";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://venez.la"),
  title: {
    default: "vene.zla — Textil, deporte y ropa laboral",
    template: "%s · vene.zla",
  },
  description:
    "Tienda online de textil casual, ropa deportiva, ropa laboral y calzado. Calidad profesional a precio de público, con envío en 24-48 h.",
  keywords: ["ropa laboral", "textil", "deporte", "camisetas", "polos", "calzado laboral", "vene.zla"],
  openGraph: {
    title: "vene.zla — Textil, deporte y ropa laboral",
    description: "Calidad profesional a precio de público. Envío en 24-48 h.",
    type: "website",
    locale: "es_ES",
    siteName: "vene.zla",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories();

  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Header categories={categories} />
          <main>{children}</main>
          <Footer categories={categories} />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
