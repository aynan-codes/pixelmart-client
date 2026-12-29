export type UserRole = "Buyer" | "Seller" | "Admin";

export type UserStatus = "Active" | "Suspended";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
}