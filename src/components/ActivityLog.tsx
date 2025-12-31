import React from "react";
import { ActivityLog } from "@/lib/types";
import { Activity } from "lucide-react";

interface ActivityLogProps {
  logs: ActivityLog[];
}

export default function ActivityLogComponent({ logs }: ActivityLogProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Activity Log</h2>
      <div className="space-y-6">
        {logs.map((log, idx) => (
          <div key={log.id} className="flex items-start space-x-3 relative">
            {/* Connecting Line */}
            {idx !== logs.length - 1 && (
              <div className="absolute left-[11px] top-6 bottom-[-24px] w-px bg-gray-200"></div>
            )}

            <div className="p-1.5 bg-gray-50 rounded-full text-gray-500 mt-0.5 shrink-0 z-10">
              <Activity size={14} />
            </div>
            <div>
              <p className="text-sm text-gray-900">
                <span className="font-semibold">{log.user}</span> {log.action}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{log.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
