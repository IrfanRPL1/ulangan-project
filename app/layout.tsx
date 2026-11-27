import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrintKu | Print & Fotocopy",
  description:
    "PrintKu menyediakan layanan print, fotocopy, scan, jilid, dan laminating.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}