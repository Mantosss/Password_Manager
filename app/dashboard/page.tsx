"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { usePasswords } from "@/hooks/usePasswords";
import PasswordForm from "@/components/PasswordForm";
import PasswordList from "@/components/PasswordList";
import { PasswordEntry, PasswordEntryDecrypted } from "@/lib/passwordStore";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter();

  const {
    passwords,
    visibleIds,
    loadPasswords,
    addOrUpdate,
    remove,
    toggleVisibility,
    getDecrypted,
  } = usePasswords(user?.email ?? "");

  const [editEntry, setEditEntry] = useState<PasswordEntryDecrypted | null>(null);
  const [search, setSearch] = useState("");

  // Auth guard (client-side)
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  // ShowPasswords: Fetches and displays all stored passwords
  useEffect(() => {
    if (user?.email) {
      loadPasswords();
    }
  }, [user, loadPasswords]);

  // SavePassword handler
  const handleSave = (
    data: { siteName: string; siteUrl: string; username: string; password: string },
    id?: string
  ) => {
    addOrUpdate(data, id);
    setEditEntry(null);
    toast.success(id ? "Password updated!" : "Password saved!");
  };

  // EditPassword: pre-fills form with stored data
  const handleEdit = (id: string) => {
    const entry = passwords.find((p) => p.id === id);
    if (entry) {
      const decrypted = getDecrypted(entry);
      setEditEntry(decrypted);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // DeletePassword
  const handleDelete = (id: string) => {
    remove(id);
  };

  // Get decrypted password string for a card
  const getDecryptedPassword = (entry: PasswordEntry) => {
    return getDecrypted(entry).password;
  };

  // Filter passwords by search
  const filtered = passwords.filter(
    (p) =>
      p.siteName.toLowerCase().includes(search.toLowerCase()) ||
      p.username.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    router.push("/login");
  };

  if (!isAuthenticated || !user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔑</span>
            <h1 className="font-bold text-gray-900 text-lg">Password Manager</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-sm bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{passwords.length}</p>
            <p className="text-xs text-gray-500 mt-1">Total Passwords</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-600">
              {new Set(passwords.map((p) => p.siteName)).size}
            </p>
            <p className="text-xs text-gray-500 mt-1">Unique Sites</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center col-span-2 sm:col-span-1">
            <p className="text-2xl font-bold text-purple-600">🔒</p>
            <p className="text-xs text-gray-500 mt-1">AES Encrypted</p>
          </div>
        </div>

        {/* Add / Edit Form */}
        <PasswordForm
          onSubmit={handleSave}
          editEntry={editEntry}
          onCancel={() => setEditEntry(null)}
        />

        {/* Search & Password List */}
        <div>
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
            <h2 className="text-lg font-semibold text-gray-800">
              Your Passwords
              {filtered.length !== passwords.length && (
                <span className="text-sm font-normal text-gray-400 ml-2">
                  ({filtered.length} of {passwords.length})
                </span>
              )}
            </h2>
            <input
              type="text"
              placeholder="🔍 Search by site or username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
            />
          </div>

          {/* RenderPasswordList */}
          <PasswordList
            entries={filtered}
            visibleIds={visibleIds}
            onToggleVisibility={toggleVisibility}
            onEdit={handleEdit}
            onDelete={handleDelete}
            getDecryptedPassword={getDecryptedPassword}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-6 mt-8">
        All passwords are AES-encrypted before storage. Your data never leaves your
        browser.
      </footer>
    </div>
  );
}