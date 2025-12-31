import React from "react";
import {
  Search,
  SlidersHorizontal,
  ListFilter,
  LayoutGrid,
} from "lucide-react";

interface WorkspaceHeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onNewClick: () => void;
}

export default function WorkspaceHeader({
  searchTerm,
  onSearchChange,
  onNewClick,
}: WorkspaceHeaderProps) {
  return (
    <div className="px-6 py-6 border-b border-gray-200 bg-white shrink-0">
      {/* Row 1: Workspace Name */}
      <div className="mb-6">
        <button className="flex items-center gap-1 text-gray-700 font-bold hover:text-black text-sm transition-colors cursor-pointer">
          <span>Name of the Workspace</span>
        </button>
      </div>

      {/* Row 2: Search and New Button */}
      <div className="flex items-center justify-between gap-6 mb-4">
        <div className="relative group flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors"
            size={16}
          />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
          />
        </div>

        <button
          onClick={onNewClick}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm shrink-0"
        >
          + New
        </button>
      </div>

      {/* Row 3: Filter and Display */}
      <div className="flex items-center justify-between">
        {/* Filter Button */}
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white
               text-gray-700 shadow-sm hover:bg-gray-50 transition"
        >
          <ListFilter size={18} className="text-gray-600" />
          <span className="font-medium">Filter</span>
        </button>

        {/* Display Button */}
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white
               text-gray-700 shadow-sm hover:bg-gray-50 transition"
        >
          <SlidersHorizontal size={18} className="text-gray-600" />
          <span className="font-medium">Display</span>
        </button>
      </div>
    </div>
  );
}
