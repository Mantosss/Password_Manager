import { encryptPassword, decryptPassword } from "./crypto";

export interface PasswordEntry {
  id: string;
  siteName: string;
  siteUrl: string;
  username: string;
  encryptedPassword: string;
  createdAt: string;
  updatedAt: string;
}

export interface PasswordEntryDecrypted extends Omit<PasswordEntry, "encryptedPassword"> {
  password: string;
}

function getKey(userEmail: string) {
  return `pm_passwords_${userEmail}`;
}

export function getAllPasswords(userEmail: string): PasswordEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(getKey(userEmail));
  if (!raw) return [];
  try {
    return JSON.parse(raw) as PasswordEntry[];
  } catch {
    return [];
  }
}

export function savePassword(
  userEmail: string,
  data: { siteName: string; siteUrl: string; username: string; password: string },
  existingId?: string
): void {
  const all = getAllPasswords(userEmail);
  const encrypted = encryptPassword(data.password);
  const now = new Date().toISOString();

  if (existingId) {
    const updated = all.map((e) =>
      e.id === existingId
        ? {
            ...e,
            siteName: data.siteName,
            siteUrl: data.siteUrl,
            username: data.username,
            encryptedPassword: encrypted,
            updatedAt: now,
          }
        : e
    );
    localStorage.setItem(getKey(userEmail), JSON.stringify(updated));
  } else {
    const newEntry: PasswordEntry = {
      id: crypto.randomUUID(),
      siteName: data.siteName,
      siteUrl: data.siteUrl,
      username: data.username,
      encryptedPassword: encrypted,
      createdAt: now,
      updatedAt: now,
    };
    localStorage.setItem(getKey(userEmail), JSON.stringify([...all, newEntry]));
  }
}

export function deletePassword(userEmail: string, id: string): void {
  const all = getAllPasswords(userEmail);
  const filtered = all.filter((e) => e.id !== id);
  localStorage.setItem(getKey(userEmail), JSON.stringify(filtered));
}

export function decryptEntry(entry: PasswordEntry): PasswordEntryDecrypted {
  return {
    id: entry.id,
    siteName: entry.siteName,
    siteUrl: entry.siteUrl,
    username: entry.username,
    password: decryptPassword(entry.encryptedPassword),
    createdAt: entry.createdAt,
    updatedAt: entry.updatedAt,
  };
}