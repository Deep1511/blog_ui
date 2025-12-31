import React from "react";
import { X } from "lucide-react";
import { Tab } from "@/lib/types";

export interface TabsProps {
  tabs: Tab[];
  activeTabId: string;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
}

export default function Tabs({
  tabs,
  activeTabId,
  onSelect,
  onClose,
}: TabsProps) {
  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="flex items-center space-x-6 overflow-x-auto px-6 no-scrollbar">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className="relative flex items-center py-4 cursor-pointer group min-w-max"
            onClick={() => onSelect(tab.id)}
          >
            <span
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                activeTabId === tab.id
                  ? "text-black font-semibold"
                  : "text-gray-500"
              }`}
            >
              {tab.name}
            </span>

            {/* Close Button (Only for document tabs) */}
            {tab.type === "document" && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(tab.id);
                }}
                className="ml-2 text-gray-400 hover:text-gray-600 p-0.5 rounded-full hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            )}

            {/* Active Indicator Line */}
            {activeTabId === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
