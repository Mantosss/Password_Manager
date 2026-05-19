"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { passwordEntrySchema } from "@/lib/schemas";
import { PasswordEntryDecrypted } from "@/lib/passwordStore";

interface FormData {
  siteName: string;
  siteUrl: string;
  username: string;
  password: string;
}

interface Props {
  onSubmit: (data: FormData, id?: string) => void;
  editEntry?: PasswordEntryDecrypted | null;
  onCancel?: () => void;
}

export default function PasswordForm({ onSubmit, editEntry, onCancel }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(passwordEntrySchema) as any,
    defaultValues: { siteName: "", siteUrl: "", username: "", password: "" },
  });

  useEffect(() => {
    if (editEntry) {
      reset({
        siteName: editEntry.siteName,
        siteUrl: editEntry.siteUrl,
        username: editEntry.username,
        password: editEntry.password,
      });
    } else {
      reset({ siteName: "", siteUrl: "", username: "", password: "" });
    }
  }, [editEntry, reset]);

  const handleFormSubmit = (data: FormData) => {
    onSubmit(data, editEntry?.id);
    if (!editEntry) reset();
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {editEntry ? "✏️ Edit Password Entry" : "➕ Add New Password"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Site Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Site Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("siteName")}
            placeholder="e.g. Google"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.siteName && (
            <p className="text-red-500 text-xs mt-1">{errors.siteName.message}</p>
          )}
        </div>

        {/* Site URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Site URL
          </label>
          <input
            {...register("siteUrl")}
            placeholder="https://google.com"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.siteUrl && (
            <p className="text-red-500 text-xs mt-1">{errors.siteUrl.message}</p>
          )}
        </div>

        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username / Email <span className="text-red-500">*</span>
          </label>
          <input
            {...register("username")}
            placeholder="user@example.com"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.username && (
            <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            {...register("password")}
            type="text"
            placeholder="Enter password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {editEntry ? "Update Entry" : "Save Password"}
        </button>
        {editEntry && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}