import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import { getDb } from "@/lib/db";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings } = getDb();
  return (
    <>
      <Navbar phone={settings.phone} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
      <WhatsAppFloat whatsapp={settings.whatsapp} />
    </>
  );
}
