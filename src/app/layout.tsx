import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MMI HUB — Tous les sites de la promo',
  description: 'Retrouvez tous les sites et projets créés par les étudiants MMI au même endroit.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
