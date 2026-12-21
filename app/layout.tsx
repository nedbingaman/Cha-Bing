import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cha-Bing',
  description: 'Household finance for Ned and Katie',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-cb-theme="system">
      <body>{children}</body>
    </html>
  );
}
