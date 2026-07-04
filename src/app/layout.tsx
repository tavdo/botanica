import type { Metadata } from "next";
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart/context";
import { CartDrawerProvider } from "@/lib/cart/drawer-context";
import { ToastProvider } from "@/lib/toast/context";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { getDeliveryFee } from "@/lib/data";

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-georgian",
  weight: ["400", "500", "600", "700"],
});

const notoSerifGeorgian = Noto_Serif_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-serif",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Botanica Flowers — თაიგულები თბილისში",
    template: "%s | Botanica Flowers",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  description:
    "Botanica Flowers — თბილისში ყვავილების მიწოდება. მზა თაიგულები და შენით აწყობილი კომპოზიციები.",
  keywords: ["ყვავილები", "ბუკეტი", "თბილისი", "მიწოდება", "Botanica Flowers"],
  openGraph: {
    title: "Botanica Flowers — თაიგულები თბილისში",
    description: "თბილისში ყვავილების მიწოდება",
    locale: "ka_GE",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const deliveryFee = await getDeliveryFee();

  return (
    <html lang="ka">
      <body
        className={`${notoGeorgian.variable} ${notoSerifGeorgian.variable} font-sans antialiased min-h-screen flex flex-col bg-cream text-ink overflow-x-hidden`}
      >
        <CartProvider>
          <CartDrawerProvider>
            <ToastProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <CartDrawer deliveryFee={deliveryFee} />
            </ToastProvider>
          </CartDrawerProvider>
        </CartProvider>
      </body>
    </html>
  );
}
