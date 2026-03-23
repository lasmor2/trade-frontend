import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  shadow?: boolean;
}

export function Card({ children, className = "", shadow = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-lg p-4 ${shadow ? "shadow-md" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }: CardProps) {
  return <div className={`border-b pb-4 mb-4 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = "" }: CardProps) {
  return <div className={`${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }: CardProps) {
  return <div className={`border-t pt-4 mt-4 ${className}`}>{children}</div>;
}
