import type { CatalogItem } from '@/components/product-card';
import { doorOptions } from './door-options';
import { findProduct, startingPrice, type Product } from './commerce';
import { readyProducts } from './ready-products';

const packageItem = (p: (typeof readyProducts)[number]): CatalogItem => ({
  id: p.id, url: '/ready-layouts/' + p.id, image: p.image, name: p.name, summary: p.description, group: p.category,
  kicker: p.category + ' collection', code: p.code, badge: p.design.shape,
  chips: [p.design.width + ' mm wall A', p.counts.drawers ? p.counts.drawers + ' drawers' : p.counts.rails ? p.counts.rails + ' hanging rails' : p.counts.shelves + ' shelves', 'Classic White'],
  price: startingPrice(findProduct('pkg:' + p.id)!),
});
const doorItem = (d: (typeof doorOptions)[number]): CatalogItem => { const prod = findProduct('door:' + d.id)!; return {
  id: d.id, url: '/sliding-doors/' + d.id, image: d.image, name: d.name, summary: d.description, group: d.finish,
  kicker: 'Sliding doors', code: prod.sku, badge: d.finish,
  chips: ['2 or 3 doors', '2400 mm high', 'Supply only'], price: startingPrice(prod),
}; };

export const packageItems = () => readyProducts.map(packageItem);
export const doorItems = () => doorOptions.map(doorItem);
/** Card data for any shop product, used by "related products" blocks. */
export function itemFor(p: Product): CatalogItem {
  if (p.kind === 'door') return doorItem(doorOptions.find((d) => d.id === p.slug)!);
  return packageItem(readyProducts.find((r) => r.id === p.slug)!);
}
