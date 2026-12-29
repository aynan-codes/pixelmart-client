export type PaymentStatus = "Paid" | "Pending" | "Failed";

export type OrderStatus = "Completed" | "Processing" | "Cancelled";

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  payment: PaymentStatus;
  status: OrderStatus;
  date: string;
}