import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/archivo-black";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/cart";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Charcuterie Rouland · Charcuterie artisanale sur les marchés", template: "%s · Charcuterie Rouland" },
  description:
    "Charcuterie et traiteur artisanal sur les marchés. Précommandez en ligne et récupérez votre commande au stand. Commandes des fêtes ouvertes.",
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
