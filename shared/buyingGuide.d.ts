declare module '@shared/buyingGuide.mjs' {
  export const SHOP_TYPE_PATH: string;
  export const SHOP_TYPE_UPDATED: string;
  export const SHOP_TYPE_UPDATED_LABEL: string;
  export const BRAND_GUIDE_LINKS: Array<{ href: string; label: string }>;
  export function automotiveFaqs(): Array<{ question: string; answer: string }>;
  export function industrialFaqs(): Array<{ question: string; answer: string }>;
  export function shopTypeFaqs(): Array<{ question: string; answer: string }>;
  type GuideCell = string | { text: string; href?: string };
  type GuideTable = { caption: string; headers: string[]; rows: GuideCell[][] };
  export function automotiveGuideSections(products: unknown[]): Array<{ heading: string; paragraphs: string[]; table?: GuideTable }>;
  export function industrialGuideSections(products: unknown[]): Array<{ heading: string; paragraphs: string[]; table?: GuideTable }>;
  export function shopTypeSections(products: unknown[]): Array<{ heading: string; paragraphs: string[]; table?: GuideTable }>;
  export function itemListNode(origin?: string): Record<string, unknown>;
  export function intake20x20Table(products: unknown[]): { caption: string; headers: string[]; rows: Array<Array<string | { text: string; href?: string }>> };
  export function intake20x20Faqs(): Array<{ question: string; answer: string }>;
  export function intake20x20ItemList(origin?: string): Record<string, unknown>;
  export function sizeSummary(products: unknown[], handle: string, limit?: number): string;
  export function tablePlainText(table?: { caption: string; headers: string[]; rows: unknown[][] } | null): string[];
}
