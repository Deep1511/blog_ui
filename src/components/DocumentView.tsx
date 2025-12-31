import { Document, ActivityLog } from "@/lib/types";
import Badge from "./ui/badge";
import ActivityLogComponent from "./ActivityLog";
import { Clock, ArrowRight } from "lucide-react";

interface DocumentViewProps {
  doc: Document;
  logs: ActivityLog[];
}

export default function DocumentView({ doc, logs }: DocumentViewProps) {
  return (
    <div className="flex h-full bg-white">
      <div className="flex-1 p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              {doc.name}
            </h1>
          </div>

          <div className="border-t border-gray-100 my-3"></div>

          <div className="mb-10">
            <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
              {doc.description}
            </p>
          </div>

          <ActivityLogComponent logs={logs} />

          <div className="mt-10">
            <div className="relative">
              <textarea
                placeholder="Leave a comment"
                rows={3}
                className="
                    w-full
                    resize-none
                    rounded-md
                    border border-gray-200
                    px-3 py-2
                    pr-10
                    text-sm text-gray-900
                 placeholder:text-gray-400
                    focus:outline-none
                    focus:ring-1
                 focus:ring-black
                 focus:border-black
                    transition
                "
              />

              <button
                className="
                     absolute
                     bottom-2
                     right-2
                     p-1.5
                     rounded-md
                     text-gray-400
                     hover:text-black
                     hover:bg-gray-100
                     transition
                    "
                title="Send comment"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-72 lg:w-80 border-l border-gray-200 bg-gray-50/30 p-6 hidden lg:block">
        <h3 className="font-semibold text-gray-900 mb-6 text-sm tracking-wide">
          Properties
        </h3>

        <div className="space-y-6">
          <div className="group">
            <p className="text-xs text-gray-400 tracking-wide mb-1 font-medium group-hover:text-gray-500 transition-colors">
              Last updated
            </p>
            <div className="flex items-center text-sm text-gray-800 font-medium">
              <Clock size={14} className="mr-2 text-gray-400" />
              {doc.updated}, 2025
            </div>
          </div>

          <div className="group">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1 font-medium group-hover:text-gray-500 transition-colors">
              Admin
            </p>
            <div className="flex items-center text-sm text-gray-800 font-medium">
              <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs mr-2 font-bold">
                {doc.admin[0]}
              </div>
              {doc.admin}
            </div>
          </div>

          <div className="group">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1 font-medium group-hover:text-gray-500 transition-colors">
              Status
            </p>
            <div className="mt-1">
              <Badge status={doc.status} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
