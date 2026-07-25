"use client";

import { useState } from "react";
import { FieldError } from "react-hook-form";

interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  register?: any;
  error?: FieldError;
}

export default function Input({
  label,
  type = "text",
  placeholder,
  register,
  error,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <input
          {...register}
          type={
            isPassword
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          className={`w-full rounded-lg border px-4 py-3 pr-16 outline-none transition ${
            error
              ? "border-red-500"
              : "border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-orange-600"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}