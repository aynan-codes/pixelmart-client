export const PRODUCT_CATEGORIES = [
  "All",
  "UI Kits",
  "Templates",
  "Graphics",
  "Icons",
  "Fonts",
  "Illustrations",
  "Mockups",
  "Photography",
  "Videos",
  "Audio",
  "Other",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const DEFAULT_CATEGORY: ProductCategory = "All";