export type PaymentStatus = "Successful" | "Pending" | "Failed";

export interface Payment {
  id: string;
  orderId: string;
  customer: string;
  email: string;
  method: string;
  amount: number;
  status: PaymentStatus;
  date: string;
}