import type { Metadata } from "next";
import { Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart/context";

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-georgian",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Botanica Flowers — ყვავილების მაღაზია",
    template: "%s | Botanica Flowers",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  description:
    "Botanica Flowers — თბილისი-ში ყვავილების მიწოდება. მზა ბუკეტები და მორგებული ბუკეტის შექმნა.",
  keywords: ["ყვავილები", "ბუკეტი", "თბილისი", "მიწოდება", "Botanica Flowers"],
  openGraph: {
    title: "Botanica Flowers — ყვავილების მაღაზია",
    description: "თბილისი-ში ყვავილების მიწოდება",
    locale: "ka_GE",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Botanica Flowers",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ka">
      <body
        className={`${notoGeorgian.variable} font-sans antialiased min-h-screen flex flex-col bg-cream text-charcoal`}
      >
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
