
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pittman Luxury Rentals",
  description: "Luxury vehicle rentals in Dutchess County, New York."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
