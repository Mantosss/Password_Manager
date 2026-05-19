import { useState, useCallback } from "react";
import {
  getAllPasswords,
  savePassword,
  deletePassword,
  decryptEntry,
  PasswordEntry,
  PasswordEntryDecrypted,
} from "@/lib/passwordStore";

export function usePasswords(userEmail: string) {
  const [passwords, setPasswords] = useState<PasswordEntry[]>([]);
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());

  const loadPasswords = useCallback(() => {
    const all = getAllPasswords(userEmail);
    setPasswords(all);
  }, [userEmail]);

  const addOrUpdate = useCallback(
    (
      data: { siteName: string; siteUrl: string; username: string; password: string },
      existingId?: string
    ) => {
      savePassword(userEmail, data, existingId);
      loadPasswords();
    },
    [userEmail, loadPasswords]
  );

  const remove = useCallback(
    (id: string) => {
      deletePassword(userEmail, id);
      loadPasswords();
    },
    [userEmail, loadPasswords]
  );

  const toggleVisibility = useCallback((id: string) => {
    setVisibleIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const getDecrypted = useCallback(
    (entry: PasswordEntry): PasswordEntryDecrypted => decryptEntry(entry),
    []
  );

  const maskPassword = (len: number = 10) => "•".repeat(len);

  return {
    passwords,
    visibleIds,
    loadPasswords,
    addOrUpdate,
    remove,
    toggleVisibility,
    getDecrypted,
    maskPassword,
  };
}