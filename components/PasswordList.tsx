"use client";

import { PasswordEntry } from "@/lib/passwordStore";
import PasswordCard from "./PasswordCard";

interface Props {
  entries: PasswordEntry[];
  visibleIds: Set<string>;
  onToggleVisibility: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  getDecryptedPassword: (entry: PasswordEntry) => string;
}

// RenderPasswordList: Generates and renders the list of stored password entries
export default function PasswordList({
  entries,
  visibleIds,
  onToggleVisibility,
  onEdit,
  onDelete,
  getDecryptedPassword,
}: Props) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-4">🔐</div>
        <p className="text-lg font-medium">No passwords saved yet.</p>
        <p className="text-sm mt-1">Use the form above to add your first entry.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {entries.map((entry) => (
        <PasswordCard
          key={entry.id}
          entry={entry}
          isVisible={visibleIds.has(entry.id)}
          decryptedPassword={getDecryptedPassword(entry)}
          onToggleVisibility={onToggleVisibility}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}