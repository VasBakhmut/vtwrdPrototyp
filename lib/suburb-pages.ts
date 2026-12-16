import { baysidePages } from "./suburb-pages-bayside";
import { southEastPagesOne } from "./suburb-pages-south-east-1";
import { southEastPagesTwo } from "./suburb-pages-south-east-2";
import { morningtonPages } from "./suburb-pages-mornington";
import type { SuburbPage } from "./suburb-types";

/** Hand-written copy for every suburb in lib/areas.ts. Add a suburb there and here together. */
export const suburbPages: SuburbPage[] = [...baysidePages, ...southEastPagesOne, ...southEastPagesTwo, ...morningtonPages];
export const findSuburbPage = (slug: string) => suburbPages.find((p) => p.slug === slug);
