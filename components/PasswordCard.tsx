"use client";

import toast from "react-hot-toast";
import { PasswordEntry } from "@/lib/passwordStore";
import React from "react";

interface Props {
  entry: PasswordEntry;
  isVisible: boolean;
  decryptedPassword: string;
  onToggleVisibility: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function PasswordCard({
  entry,
  isVisible,
  decryptedPassword,
  onToggleVisibility,
  onEdit,
  onDelete,
}: Props) {
  const maskPassword = () => "•".repeat(12);

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(decryptedPassword);
      toast.success("Password copied to clipboard!");
    } catch {
      toast.error("Failed to copy password.");
    }
  };

  const handleDelete = () => {
    if (confirm(`Delete password for "${entry.siteName}"?`)) {
      onDelete(entry.id);
      toast.success(`Deleted "${entry.siteName}" successfully.`);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-800 text-base">
            {entry.siteName}
          </h3>
          {entry.siteUrl &&
            React.createElement(
              "a",
              {
                href: entry.siteUrl,
                target: "_blank",
                rel: "noreferrer",
                className: "text-blue-500 text-xs hover:underline",
              },
              entry.siteUrl,
            )}
        </div>
        <span className="text-xs text-gray-400">
          {new Date(entry.updatedAt).toLocaleDateString()}
        </span>
      </div>

      {/* Username */}
      <div className="mb-2">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Username
        </span>
        <p className="text-sm text-gray-800 mt-0.5">{entry.username}</p>
      </div>

      {/* Password */}
      <div className="mb-4">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Password
        </span>
        <p className="text-sm text-gray-800 mt-0.5 font-mono tracking-widest">
          {isVisible ? decryptedPassword : maskPassword()}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onToggleVisibility(entry.id)}
          className="flex items-center gap-1 text-xs px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50 transition"
        >
          {isVisible ? "🙈 Hide" : "👁️ Show"}
        </button>

        <button
          onClick={copyPassword}
          className="flex items-center gap-1 text-xs px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50 transition"
        >
          📋 Copy
        </button>

        <button
          onClick={() => onEdit(entry.id)}
          className="flex items-center gap-1 text-xs px-3 py-1.5 bg-yellow-50 border border-yellow-300 text-yellow-700 rounded-md hover:bg-yellow-100 transition"
        >
          ✏️ Edit
        </button>

        <button
          onClick={handleDelete}
          className="flex items-center gap-1 text-xs px-3 py-1.5 bg-red-50 border border-red-300 text-red-600 rounded-md hover:bg-red-100 transition"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
