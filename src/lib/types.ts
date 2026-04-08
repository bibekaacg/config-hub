export type UserRole = "editor" | "approver";

export interface User {
  email: string;
  role: UserRole;
}

export type ConfigStatus = "draft" | "pending" | "approved" | "rejected";

export interface Config {
  id: string;
  market: string;
  product: string;
  version: string;
  bureau: string;
  amlThreshold: number;
  minCreditScore: number;
  status: ConfigStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}
