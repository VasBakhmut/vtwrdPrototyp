import { Product, startingPrice } from './commerce';
import { siteUrl } from './seo';

/** schema.org Product + Offer. The offer uses the starting configuration price; omitted when a product has no price. */
export function productJsonLd(p: Product, description: string, extra: Record<string, unknown> = {}) {
  const price = startingPrice(p);
  return {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.sku, description, image: siteUrl + p.image,
    brand: { '@type': 'Brand', name: 'VT Wardrobes' }, category: p.category,
    ...extra,
    ...(price === null ? {} : { offers: { '@type': 'Offer', priceCurrency: 'AUD', price: (price / 100).toFixed(2), availability: 'https://schema.org/MadeToOrder', url: siteUrl + p.url, seller: { '@type': 'Organization', name: 'VT Wardrobes' } } }),
  };
}
