export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  features: string[];
  seller: string;
}

export type ProductStatus = "Approved" | "Pending" | "Rejected";