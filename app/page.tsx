import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { homeFaqs } from "@/lib/home-faq";
import { faqJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Custom Wardrobes Melbourne | VT Wardrobes", "Custom built-in wardrobes, walk-in robes, pantry and garage storage across metropolitan Melbourne. Explore ready layouts and request a free measure and quote.", "/", "/images/hero-wardrobe-v2.webp");

export default function Page() {
  return <><JsonLd data={organizationJsonLd()} /><JsonLd data={faqJsonLd(homeFaqs)} /><HomePage /></>;
}
