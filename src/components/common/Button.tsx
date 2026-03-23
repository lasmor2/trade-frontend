import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "long" | "short";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  onClick,
  disabled = false,
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 active:scale-95",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 active:scale-95",
    success: "bg-green-600 text-white hover:bg-green-700 active:scale-95",
    danger: "bg-red-600 text-white hover:bg-red-700 active:scale-95",
    long: "bg-green-50 text-green-700 border-2 border-green-600 hover:bg-green-600 hover:text-white active:scale-95",
    short:
      "bg-red-50 text-red-700 border-2 border-red-600 hover:bg-red-600 hover:text-white active:scale-95",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-6 py-4 text-lg w-full",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function IconButton({
  children,
  onClick,
  disabled = false,
  className = "",
}: Omit<ButtonProps, "variant" | "size"> & { children: React.ReactNode }) {
  const baseStyles =
    "rounded-full p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${className}`}
    >
      {children}
    </button>
  );
}
