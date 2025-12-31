import { Document } from "@/lib/types";
import Badge from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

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
    <div className="flex-1 flex flex-col">
      <div className="overflow-auto px-4">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-white z-10 shadow-sm">
            <tr className="text-xs text-gray-500 font-medium tracking-wider border-b border-gray-100">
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
                className="group hover:bg-[#FBFAF3] transition-colors cursor-pointer"
                onClick={() => onOpenDoc(doc)}
              >
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900 group-hover:text-black">
                      {doc.name}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDoc(doc);
                      }}
                      className="
                            opacity-0 group-hover:opacity-100
                            flex items-center gap-1.5
                            px-3 py-1.5
                            text-xs font-medium
                            rounded-md
                            border border-indigo-200
                           bg-white
                           hover:bg-indigo-50
                           hover:border-indigo-300
                            transition-all duration-200
                            translate-x-2 group-hover:translate-x-0
                          "
                    >
                      Open
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </td>
                <td className="py-3 text-sm text-gray-600">{doc.updated}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                      {doc.admin[0]}
                    </div>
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

      {/* --- Pagination --- */}
      <div className="px-6 py-3 border-t border-gray-100 flex items-center justify-between bg-white text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
          >
            ‹
          </button>

          <select
            value={currentPage}
            onChange={(e) => onPageChange(Number(e.target.value))}
            className="border border-gray-200 rounded px-2 py-0.5 text-sm bg-white"
          >
            {[...Array(totalPages)].map((_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
          >
            ›
          </button>

          <span className="ml-4 text-gray-500">
            {(currentPage - 1) * 25 + 1}–
            {Math.min(currentPage * 25, totalCount)} of {totalCount}
          </span>
        </div>

        <div>
          <select className="border border-gray-200 rounded px-2 py-0.5 bg-white text-gray-600">
            <option>25 per page</option>
            <option>50 per page</option>
            <option>100 per page</option>
          </select>
        </div>
      </div>
    </div>
  );
}
