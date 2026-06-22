import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "NÚMINA — Demo privada",
  description:
    "Demo privada para una web de NÚMINA: piercing, tattoo, estilo y cotización por WhatsApp en La Molina.",
  robots: "noindex, nofollow",
  openGraph: {
    title: "NÚMINA — Demo privada",
    description:
      "Demo privada para una web de NÚMINA: piercing, tattoo, estilo y cotización por WhatsApp en La Molina.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cinzel.variable} ${cormorant.variable} ${manrope.variable}`}
    >
      <body className="font-manrope">{children}</body>
    </html>
  );
}
