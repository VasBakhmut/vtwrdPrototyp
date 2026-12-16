import { Product, startingPrice } from './commerce';
import { orgRef, siteUrl } from './seo';
import { DELIVERY_FLAT } from './commerce';

// Shipping and returns exactly as published on /shipping-and-delivery and /returns-and-refunds.
// Production (handling) time is left out until the business confirms it. Delivery is 2 to 3 days after production.
const shippingDetails = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: (DELIVERY_FLAT / 100).toFixed(2), currency: 'AUD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'AU', addressRegion: 'VIC' },
  deliveryTime: { '@type': 'ShippingDeliveryTime', transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 3, unitCode: 'DAY' } },
};
const returnPolicy = {
  '@type': 'MerchantReturnPolicy', applicableCountry: 'AU',
  returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
  merchantReturnLink: siteUrl + '/returns-and-refunds',
};

/** schema.org Product + Offer. The offer uses the starting configuration price; omitted when a product has no price. */
export function productJsonLd(p: Product, description: string, extra: Record<string, unknown> = {}) {
  const price = startingPrice(p);
  return {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.sku, description, image: siteUrl + p.image,
    brand: { '@type': 'Brand', name: 'VT Wardrobes' }, category: p.category,
    ...extra,
    ...(price === null ? {} : { offers: { '@type': 'Offer', priceCurrency: 'AUD', price: (price / 100).toFixed(2), availability: 'https://schema.org/MadeToOrder', url: siteUrl + p.url, seller: orgRef, shippingDetails, hasMerchantReturnPolicy: returnPolicy } }),
  };
}
