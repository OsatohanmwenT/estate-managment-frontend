export type User = {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
  phone?: string;
  address?: string;
  role: "admin" | "manager" | "surveyor";
};

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: "admin" | "manager" | "surveyor";
  phone?: string;
  address?: string;
};