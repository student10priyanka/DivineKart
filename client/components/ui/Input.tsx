"use client";

import {
  forwardRef,
  InputHTMLAttributes,
  useState,
} from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, type = "text", ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>

        <div className="relative">
          <input
            ref={ref}
            {...props}
            type={
              isPassword
                ? showPassword
                  ? "text"
                  : "password"
                : type
            }
            className={`w-full rounded-lg border px-4 py-3 pr-16 outline-none transition ${
              error
                ? "border-red-500"
                : "border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            }`}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-orange-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;