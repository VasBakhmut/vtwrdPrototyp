import type { Metadata } from "next";
import "./globals.css";
import "./content-updates.css";
import "./collection-refinements.css";
import "./hero-refinement.css";
import "./service-area-refinement.css";
import "./quote-banner.css";
import "./photo-comparison.css";
import "./design-polish.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteClosing } from "@/components/site-closing";
import { ContactDock } from "@/components/contact-dock";
import { CartProvider } from "@/components/cart-provider";
import { defaultOgImage } from "@/lib/seo";
import "./shop.css";
import "./shared-ui.css";
import "./home-responsive.css";
import "./mobile-pages.css";
import "./site-pages.css";
import "./cost-pages.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vtwardrobes.com.au"),
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon-96.png', type: 'image/png', sizes: '96x96' }, { url: '/brand/vt-monogram.svg', type: 'image/svg+xml', sizes: 'any' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  title: { default: "VT Wardrobes | Custom Wardrobes Melbourne", template: "%s | VT Wardrobes" },
  description: "Custom wardrobes, interiors and sliding doors, measured and installed across metropolitan Melbourne.",
  openGraph: { title: "VT Wardrobes", description: "Custom wardrobes designed, made and installed across metropolitan Melbourne.", siteName: "VT Wardrobes", locale: "en_AU", type: "website", images: [{ url: defaultOgImage, alt: "Custom wardrobe by VT Wardrobes" }] },
  twitter: { card: "summary_large_image", images: [defaultOgImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" data-scroll-behavior="smooth">
      <body><CartProvider><a className="skip-link" href="#main">Skip to content</a><Header />{children}<SiteClosing /><Footer /><ContactDock /></CartProvider></body>
    </html>
  );
}
