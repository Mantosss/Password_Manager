import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
}

// Helpers for user registry in localStorage
function getUsers(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem("pm_users");
  return raw ? JSON.parse(raw) : {};
}

function saveUser(email: string, password: string) {
  const users = getUsers();
  users[email] = password; // in real apps, hash this — for college project localStorage
  localStorage.setItem("pm_users", JSON.stringify(users));
}

// Set/clear a cookie so middleware can read it (middleware can't read localStorage)
function setCookie(name: string, value: string, days = 1) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${value};expires=${expires};path=/`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      register: (email, password) => {
        const users = getUsers();
        if (users[email]) return false; // already exists
        saveUser(email, password);
        set({ user: { email }, isAuthenticated: true });
        setCookie("pm_session", email);
        return true;
      },

      login: (email, password) => {
        const users = getUsers();
        if (users[email] !== password) return false;
        set({ user: { email }, isAuthenticated: true });
        setCookie("pm_session", email);
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
        clearCookie("pm_session");
      },
    }),
    {
      name: "pm_auth",
    }
  )
);