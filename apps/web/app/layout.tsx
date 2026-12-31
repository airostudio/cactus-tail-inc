import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/cart";
import { getNavCategories } from "@/lib/data/categories";
import { getFreeShippingNote } from "@/lib/data/settings";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cactus Tail Inc — Rock Menswear & Accessories", template: "%s | Cactus Tail Inc" },
  description: "Rock menswear and accessories: leather, black denim, band tees and hardware. Turn it up. Wear it in.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Cactus Tail Inc",
    title: "Cactus Tail Inc — Rock Menswear & Accessories",
    description: "Leather, black denim, band tees and hardware. Turn it up. Wear it in.",
  },
};

// The nav is read per request so a category appears the moment its first product is published.
// That makes every page dynamic, since they all render this layout — the alternative is a header
// frozen at build time, which is the staleness this is meant to remove.
export const dynamic = "force-dynamic";

// Reads the categories that actually have published products, so the header and footer never
// advertise an empty section and pick up a new one as soon as it has stock.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [navCategories, freeShippingNote] = await Promise.all([getNavCategories(), getFreeShippingNote()]);

  return (
    <html lang="en">
      <body className="font-sans">
        <CartProvider>
          <Header categories={navCategories} />
          <main>{children}</main>
          <Footer categories={navCategories} freeShippingNote={freeShippingNote} />
        </CartProvider>
      </body>
    </html>
  );
}
