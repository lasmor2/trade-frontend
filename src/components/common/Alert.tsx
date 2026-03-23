import React from "react";

interface AlertProps {
  children: React.ReactNode;
  type?: "success" | "error" | "info" | "warning";
  className?: string;
}

export function Alert({ children, type = "info", className = "" }: AlertProps) {
  const styles = {
    success: "bg-green-50 border-l-4 border-green-600 text-green-800",
    error: "bg-red-50 border-l-4 border-red-600 text-red-800",
    info: "bg-blue-50 border-l-4 border-blue-600 text-blue-800",
    warning: "bg-yellow-50 border-l-4 border-yellow-600 text-yellow-800",
  };

  return (
    <div className={`p-4 rounded-lg ${styles[type]} ${className}`}>
      {children}
    </div>
  );
}
