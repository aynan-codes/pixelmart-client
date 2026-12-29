export const ROUTES = {
  HOME: "/",
  EXPLORE: "/explore",
  PRODUCTS: "/products",
  CREATORS: "/creators",
  BECOME_SELLER: "/become-seller",
  ABOUT: "/about",
  CONTACT: "/contact",

  LOGIN: "/login",
  REGISTER: "/register",
  PROFILE: "/profile",

  CART: "/cart",
  CHECKOUT: "/checkout",

  PAYMENT: "/payment",
  PAYMENT_SUCCESS: "/payment/success",
  PAYMENT_FAILED: "/payment/failed",
  PAYMENT_CANCELLED: "/payment/cancelled",

  DASHBOARD: "/dashboard",
  ADMIN_DASHBOARD: "/dashboard/admin",
  BUYER_DASHBOARD: "/dashboard/buyer",
  SELLER_DASHBOARD: "/dashboard/seller",

  PRIVACY_POLICY: "/privacy-policy",
  TERMS: "/terms",
  UNAUTHORIZED: "/unauthorized",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];