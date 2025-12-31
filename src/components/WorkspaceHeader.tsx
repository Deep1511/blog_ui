import {
  Search,
  SlidersHorizontal,
  ListFilter,
  ChevronDown,
  Folder,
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
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-lg group">
          <button className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm whitespace-nowrap hover:text-black">
            <Folder size={16} className="text-gray-400" />
            Name of the Workspace
            <ChevronDown
              size={16}
              className="text-gray-400 group-hover:text-gray-600 transition-colors"
            />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group w-72">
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
            className="flex items-center gap-2 bg-[#C7B76C] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm whitespace-nowrap"
          >
            + New
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
          <ListFilter size={16} className="text-gray-500" />
          <span className="text-sm font-medium">Filter</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
          <SlidersHorizontal size={16} className="text-gray-500" />
          <span className="text-sm font-medium">Display</span>
        </button>
      </div>
    </div>
  );
}
