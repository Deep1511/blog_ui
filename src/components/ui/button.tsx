import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "px-4 py-2 rounded-md text-sm font-medium transition-colors";

  const variants = {
    primary:
      "bg-[#C7B76C] text-white hover:bg-[#C7B76C] disabled:bg-[#C7B76C] disabled:opacity-50 disabled:cursor-not-allowed",

    secondary: "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50",

    ghost: "text-gray-500 hover:text-black hover:bg-gray-100",
  };

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
