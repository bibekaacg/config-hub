import { Config, ConfigStatus, User } from "./types";

const CONFIGS_KEY = "iorigination_configs";
const USER_KEY = "iorigination_user";

// Seed data
const defaultConfigs: Config[] = [];

function getConfigs(): Config[] {
  const raw = localStorage.getItem(CONFIGS_KEY);
  return raw ? JSON.parse(raw) : defaultConfigs;
}

function saveConfigs(configs: Config[]) {
  localStorage.setItem(CONFIGS_KEY, JSON.stringify(configs));
}

export function getAllConfigs(): Config[] {
  return getConfigs();
}

export function getConfigById(id: string): Config | undefined {
  return getConfigs().find((c) => c.id === id);
}

export function createConfig(data: Omit<Config, "id" | "status" | "createdAt" | "updatedAt">): Config {
  const configs = getConfigs();
  const newConfig: Config = {
    ...data,
    id: crypto.randomUUID(),
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  configs.push(newConfig);
  saveConfigs(configs);
  return newConfig;
}

export function updateConfig(id: string, data: Partial<Config>): Config | undefined {
  const configs = getConfigs();
  const idx = configs.findIndex((c) => c.id === id);
  if (idx === -1) return undefined;
  configs[idx] = { ...configs[idx], ...data, updatedAt: new Date().toISOString() };
  saveConfigs(configs);
  return configs[idx];
}

export function submitForApproval(id: string): Config | undefined {
  return updateConfig(id, { status: "pending" });
}

export function approveConfig(id: string): Config | undefined {
  return updateConfig(id, { status: "approved" });
}

export function rejectConfig(id: string): Config | undefined {
  return updateConfig(id, { status: "rejected" });
}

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
