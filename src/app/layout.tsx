import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CB Store — Premium Shopping in Ireland",
  description:
    "CB Store — your go-to destination for electronics, fashion, home goods, and more. Delivered across Ireland. Pay in Euro.",
  keywords: "CB Store, online shopping, Ireland, electronics, fashion, home goods",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`h-full antialiased ${font.variable} ${font.className}`}>
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
