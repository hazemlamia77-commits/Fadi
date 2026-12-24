import type { Metadata } from "next";
import "@fontsource/tajawal/300.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";
import "@fontsource/tajawal/900.css";
import "@fontsource/reem-kufi/400.css";
import "@fontsource/reem-kufi/500.css";
import "@fontsource/reem-kufi/600.css";
import "@fontsource/reem-kufi/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";

export const metadata: Metadata = {
  title: {
    default: "فادي أبو شلانفاه | خبير عقاري في دبي — فخامة • استثمار • مشاريع تحت التنفيذ",
    template: "%s | فادي أبو شلانفاه للعقارات",
  },
  description:
    "فادي أبو شلانفاه — خبير عقاري معتمد في دبي (ORN: 74120). مشاريع حصرية تحت التنفيذ، عقارات جاهزة، وفرص استثمارية مختارة في دبي.",
  keywords: [
    "عقارات دبي",
    "فادي أبو شلانفاه",
    "مشاريع تحت التنفيذ دبي",
    "استثمار عقاري دبي",
    "فلل دبي",
    "شقق دبي مارينا",
    "off-plan Dubai",
  ],
  openGraph: {
    title: "فادي أبو شلانفاه | خبير عقاري في دبي",
    description: "مشاريع حصرية، عقارات جاهزة، وفرص استثمارية مختارة بعناية في دبي.",
    locale: "ar_AE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
