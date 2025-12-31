import { Settings, Bell } from "lucide-react";

export default function GlobalHeader() {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 z-30">
      {/* Left: Branding */}
      <div className="flex items-center gap-3">
        <span className="text-rose-500 font-bold text-xl tracking-tighter">
          airbnb
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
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
