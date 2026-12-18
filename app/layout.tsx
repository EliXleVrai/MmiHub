import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MMI Hub — Tous les outils de ta promo",
  description: "Le portail qui rassemble les projets et outils créés par la promo MMI.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
