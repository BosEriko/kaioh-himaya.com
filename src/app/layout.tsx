import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaioh Himaya",
  description: "Proprietor of a somewhat haunted feline related establishment",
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
