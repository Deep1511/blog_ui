import React from "react";
import { Check } from "lucide-react";

interface BadgeProps {
  status: "In use" | "Idle";
}

export default function Badge({ status }: BadgeProps) {
  const isActive = status === "In use";

  return (
    <div className="inline-flex items-center gap-3 text-sm">
      {isActive ? (
        <>
          <span className="relative w-5 h-5 flex items-center justify-center">
            <span className="absolute inset-0 bg-green-500 clip-hexagon" />
            <Check size={14} className="relative text-white stroke-[3]" />
          </span>

          <span className="text-black font-medium">In use</span>
        </>
      ) : (
        <>
          <span className="w-6 h-6 rounded-full border-2 border-dashed border-gray-400" />
          <span className="text-black font-medium">Idle</span>
        </>
      )}
    </div>
  );
}
