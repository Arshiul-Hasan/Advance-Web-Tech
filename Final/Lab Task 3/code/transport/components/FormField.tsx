"use client";
import { useState } from "react";

export const inputStyles = {
  normal: "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
  error: "w-full rounded-lg border border-red-500 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500",
  valid: "w-full rounded-lg border border-green-500 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
};

type FormFieldProps = {
  label: string;
  name: string;
  type: string;
  value: string;
  placeholder?: string;
  error?: string;
  touched?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export default function FormField({ label, name, type, value, placeholder, error, touched, onChange, onBlur }: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const status = !touched ? "normal" : error ? "error" : "valid";

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && showPassword ? "text" : type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={inputStyles[status]}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-lg"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {touched && error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}