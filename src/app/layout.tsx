import type { Metadata } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const balooDa2 = Baloo_Da_2({
  subsets: ["latin", "bengali"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo-da-2",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moromor Foundation — Every Assamese's Foundation",
  description:
    "Moromor Foundation gives meals, care and a chance to the children who need someone in their corner, the young dreamers who are on their own, and the elders still working to survive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${balooDa2.variable} ${hindSiliguri.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
