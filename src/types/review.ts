export type ReviewStatus = "Published" | "Pending" | "Hidden";

export interface Review {
  id: number;
  product: string;
  customer: string;
  email: string;
  rating: number;
  comment: string;
  date: string;
  status: ReviewStatus;
}