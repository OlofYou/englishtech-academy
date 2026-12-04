
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EnglishTech Academy",
  description: "Learn English. Practice Daily. Grow Digitally.",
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
