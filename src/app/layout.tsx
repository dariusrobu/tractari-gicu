import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Tractări Gicu Sebeș - Intervenții Rapide 24/7",
  description: "Servicii profesionale de tractări auto în Sebeș și pe autostradă. Disponibilitate 24/7, asigurare CMR și experiență de 15 ani.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-zinc-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}