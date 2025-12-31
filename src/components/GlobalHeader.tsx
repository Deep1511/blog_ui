import React from "react";
import { Settings, Bell } from "lucide-react";

interface GlobalHeaderProps {
  activeLabel: string;
  onLabelChange: (label: string) => void;
}

const LABELS = [
  "Label 1",
  "Label 2",
  "Label 3",
  "Label 4",
  "Label 5",
  "Label 6",
];

export default function GlobalHeader({
  activeLabel,
  onLabelChange,
}: GlobalHeaderProps) {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 z-30">
      <div className="flex items-center gap-8 overflow-hidden">
        <div className="flex items-center gap-3 shrink-0">
          <img
            src="/logo-primary.svg"
            alt="Primary Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="text-rose-500 font-bold text-xl tracking-tight ml-1 -mt-[1px]">
            airbnb
          </span>
        </div>

        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {LABELS.map((label) => (
            <button
              key={label}
              onClick={() => onLabelChange(label)}
              className={`text-sm font-medium transition-colors whitespace-nowrap h-16 relative ${
                activeLabel === label
                  ? "text-black"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {label}

              {activeLabel === label && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-colors">
          Invite members
        </button>

        <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block" />

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
          <Settings size={20} />
        </button>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs font-bold text-gray-600 ml-2">
          ME
        </div>
      </div>
    </header>
  );
}
