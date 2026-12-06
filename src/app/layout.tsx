import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/caveat-brush";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/cart";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://charcuterie-rouland.vercel.app"),
  title: { default: "Charcuterie Rouland · Le stand du marché, ouvert en ligne", template: "%s · Charcuterie Rouland" },
  description:
    "Charcuterie et traiteur fait maison, sur les marchés. Réservez en ligne, récupérez au stand sans attendre. Commandes des fêtes ouvertes.",
  openGraph: { images: ["/images/stand.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
