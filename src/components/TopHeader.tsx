import React from "react";
import { Settings, Bell, User } from "lucide-react";
import { Tab } from "@/lib/types";
import { Plus } from "lucide-react";

interface TopHeaderProps {
  tabs: Tab[];
  activeTabId: string;
  onTabSelect: (id: string) => void;
  onTabClose: (id: string) => void;
  onNewClick: () => void;
}

export default function TopHeader({
  tabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onNewClick,
}: TopHeaderProps) {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 z-30">
      {/* Left Side: Logo, Airbnb, Tabs */}
      <div className="flex items-center h-full overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-3 mr-8 shrink-0">
          {/* Airbnb Logo/Text */}
          <svg
            width="30"
            height="31"
            fill="currentColor"
            viewBox="0 0 32 32"
            className="text-rose-500 shrink-0"
          >
            <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.517 0 4.062-3.163 7-7.439 7h-.001c-4.277 0-7.439-2.938-7.439-7 0-1.045.242-1.926.91-3.517l.145-.353c.986-2.296 5.146-11.005 7.1-14.836l.533-1.025C12.537 1.963 10.992 1 16 1zm0 2c-1.659 0-2.385.477-3.335 2.188l-.523 1.008c-1.926 3.776-6.063 12.43-7.03 14.685l-.14.34c-.57 1.36-.766 2.04-.766 2.779 0 2.896 2.262 5 5.294 5 3.031 0 5.294-2.104 5.294-5 0-.74-.196-1.419-.766-2.78l-.14-.339c-.967-2.255-5.104-10.91-7.03-14.685l-.523-1.008C18.385 3.477 17.659 3 16 3z" />
          </svg>
          <span className="text-rose-500 font-bold text-xl tracking-tighter">
            airbnb
          </span>
        </div>

        {/* Home Button */}
        <button className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 mr-4 shrink-0 transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          Home
        </button>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 h-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabSelect(tab.id)}
              className={`relative h-full px-4 text-sm font-medium transition-colors whitespace-nowrap flex items-center ${
                activeTabId === tab.id
                  ? "text-black border-b-2 border-black"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.name}
              {tab.type === "document" && (
                <span className="ml-2 text-gray-400 hover:text-gray-600">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    onClick={(e) => {
                      e.stopPropagation();
                      onTabClose(tab.id);
                    }}
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tiny Plus for Tabs */}
        <button
          onClick={onNewClick}
          className="ml-4 p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors shrink-0"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Right Side: Actions */}
      <div className="flex items-center gap-2 ml-4">
        <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-colors">
          Invite members
        </button>

        <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>

        <button
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative"
          title="Settings"
        >
          <Settings size={20} />
        </button>

        <button
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs font-bold text-gray-600 cursor-pointer hover:ring-2 hover:ring-gray-200 transition-all ml-2">
          ME
        </div>
      </div>
    </header>
  );
}
