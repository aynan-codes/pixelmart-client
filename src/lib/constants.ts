export const APP_NAME = "PixelMart";

export const USER_ROLES = {
  ADMIN: "admin",
  SELLER: "seller",
  BUYER: "buyer",
} as const;

export type UserRole =
  (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const DEFAULT_PAGE_SIZE = 8;

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const MAX_PRODUCT_IMAGES = 5;