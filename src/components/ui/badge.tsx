import React from "react";

interface BadgeProps {
  status: "In use" | "Idle";
}

export default function Badge({ status }: BadgeProps) {
  const isActive = status === "In use";

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
