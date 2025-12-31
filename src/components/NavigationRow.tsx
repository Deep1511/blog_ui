import React from "react";
import { Home, Plus, X } from "lucide-react";
import { Tab } from "@/lib/types";

interface NavigationRowProps {
  tabs: Tab[];
  activeTabId: string;
  onTabSelect: (id: string) => void;
  onTabClose: (id: string) => void;
  onNewClick: () => void;
}

export default function NavigationRow({
  tabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onNewClick,
}: NavigationRowProps) {
  return (
    <div className="border-b border-gray-200 bg-white shrink-0 z-20">
      <div className="flex items-center px-6 space-x-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => onTabSelect("home")}
          className={`relative px-4 py-4 text-sm font-medium transition-colors whitespace-nowrap flex items-center ${
            activeTabId === "home"
              ? "text-black"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          <Home size={16} className="mr-2" />
          <span>Home</span>

          {/* Active Indicator for Home */}
          {activeTabId === "home" && (
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black"></div>
          )}
        </button>

        {/* --- DYNAMIC DOCUMENT TABS --- */}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabSelect(tab.id)}
            className={`relative px-4 py-4 text-sm font-medium transition-colors whitespace-nowrap flex items-center ${
              activeTabId === tab.id
                ? "text-black"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab.name}

            {/* Close button */}
            <span className="ml-2 text-gray-400 hover:text-gray-600">
              <X
                size={12}
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose(tab.id);
                }}
              />
            </span>

            {/* Active Indicator for Doc */}
            {activeTabId === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black"></div>
            )}
          </button>
        ))}

        {/* --- ADD ICON --- */}
        <button
          onClick={onNewClick}
          className="ml-4 p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors shrink-0"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}
