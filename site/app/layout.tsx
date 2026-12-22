import "./globals.css";
import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Italiana } from "next/font/google";
import { description } from "../lib/contenu";
import { CartProvider } from "./(site)/boutique/Cart";

const serif = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif",
});
const sans = Instrument_Sans({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans",
});
const brand = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-brand" });

export const metadata: Metadata = {
  title: { default: "LH-PURPLE · Jarry, Guadeloupe", template: "%s · LH-PURPLE" },
  description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={[serif.variable, sans.variable, brand.variable].join(" ")}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
