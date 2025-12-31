import React from "react";
import { Document } from "@/lib/types";
import Badge from "@/components/ui/badge";

interface TableProps {
  documents: Document[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onOpenDoc: (doc: Document) => void;
}

export default function TableView({
  documents,
  totalCount,
  currentPage,
  totalPages,
  onPageChange,
  onOpenDoc,
}: TableProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* --- TABLE CONTENT --- */}
      <div className="flex-1 overflow-auto px-6">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-white z-10 shadow-sm">
            <tr className="text-xs uppercase text-gray-500 font-medium tracking-wider border-b border-gray-100">
              <th className="py-3 font-semibold">Name</th>
              <th className="py-3 font-semibold">Last updated</th>
              <th className="py-3 font-semibold">Admin</th>
              <th className="py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {documents.map((doc) => (
              <tr
                key={doc.id}
                className="group hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => onOpenDoc(doc)}
              >
                <td className="py-3">
                  <div className="flex items-center justify-between w-full pr-8">
                    <span className="font-medium text-gray-900 group-hover:text-black">
                      {doc.name}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDoc(doc);
                      }}
                      className="text-gray-500 hover:text-black bg-white border border-gray-200 hover:border-gray-300 shadow-sm px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 duration-200"
                    >
                      Open
                    </button>
                  </div>
                </td>
                <td className="py-3 text-sm text-gray-600">{doc.updated}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                      {doc.admin[0]}
                    </div>
                    <span className="text-sm text-gray-700">{doc.admin}</span>
                  </div>
                </td>
                <td className="py-3">
                  <Badge status={doc.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {documents.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No documents found.
          </div>
        )}
      </div>

      {/* --- PAGINATION --- */}
      <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white shrink-0">
        {/* --- LEFT SIDE: Info Text --- */}
        <div className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-medium text-gray-900">
            {(currentPage - 1) * 25 + 1}
          </span>{" "}
          to{" "}
          <span className="font-medium text-gray-900">
            {Math.min(currentPage * 25, totalCount)}
          </span>{" "}
          of <span className="font-medium text-gray-900">{totalCount}</span>{" "}
          results
        </div>

        {/* --- RIGHT SIDE: Controls --- */}
        <div className="flex items-center space-x-4">
          {/* Page Navigation Group */}
          <div className="flex items-center space-x-1">
            {/* Left Arrow */}
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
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
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            {/* Dropdown Select for Page Number */}
            <select
              value={currentPage}
              onChange={(e) => onPageChange(Number(e.target.value))}
              className="h-8 border border-gray-200 rounded-md text-sm text-gray-700 bg-white hover:border-gray-300 focus:outline-none focus:border-black px-3 transition-colors cursor-pointer"
            >
              {[...Array(totalPages)].map((_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            {/* Right Arrow */}
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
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
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>

          {/* 25 per page Dropdown */}
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <select
              className="bg-transparent border-none text-gray-500 font-medium focus:ring-0 p-0 cursor-pointer hover:text-black"
              disabled // Disabled as per standard UI if functionality not requested
            >
              <option>25 per page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
