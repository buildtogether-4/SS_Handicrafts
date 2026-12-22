
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Doll Shop | Cute Dolls Collection",
  description: "Explore our beautiful collection of dolls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
