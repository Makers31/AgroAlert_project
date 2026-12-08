import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = "", ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-agro-dark mb-1">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all ${
          error ? "border-agro-red" : "border-agro-light/50"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-agro-red mt-1">{error}</span>}
    </div>
  );
};