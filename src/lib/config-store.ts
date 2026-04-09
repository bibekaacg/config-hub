import { User } from "./types";

const USER_KEY = "iorigination_user";

export function getUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function loginUser(email: string, role: "editor" | "approver"): User {
  const user: User = { email, role };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function logoutUser() {
  localStorage.removeItem(USER_KEY);
}
