export type SellerStatus = "Approved" | "Pending" | "Rejected";

export interface Seller {
  id: number;
  name: string;
  store: string;
  email: string;
  products: number;
  sales: number;
  status: SellerStatus;
  joined: string;
}