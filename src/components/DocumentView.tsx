import React from "react";
import { Document, ActivityLog } from "@/lib/types";
import Badge from "./ui/badge";
import ActivityLogComponent from "./ActivityLog";
import { User, Clock } from "lucide-react";

interface DocumentViewProps {
  doc: Document;
  logs: ActivityLog[];
}

export default function DocumentView({ doc, logs }: DocumentViewProps) {
  return (
    <div className="flex h-full bg-white">
      {/* Left Content */}
      <div className="flex-1 p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              {doc.name}
            </h1>
            <Badge status={doc.status} />
          </div>

          <div className="border-t border-gray-100 my-8"></div>

          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Description
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
              {doc.description}
            </p>
          </div>

          <ActivityLogComponent logs={logs} />
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-72 lg:w-80 border-l border-gray-200 bg-gray-50/30 p-6 hidden lg:block">
        <h3 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wide">
          Properties
        </h3>

        <div className="space-y-6">
          <div className="group">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1 font-medium group-hover:text-gray-500 transition-colors">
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

        <div className="mt-10 pt-6 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
            Members
          </h3>
          <div className="flex -space-x-2 overflow-hidden py-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-medium border border-gray-200"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
            <button className="h-8 w-8 rounded-full ring-2 ring-white bg-white border border-gray-300 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-50 transition-colors">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
