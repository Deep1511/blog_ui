"use client";

import { useState, useMemo, useEffect } from "react";
import { Document, Tab } from "@/lib/types";
import { MOCK_DOCS, MOCK_LOGS } from "@/lib/data";
import GlobalHeader from "@/components/GlobalHeader";
import NavigationRow from "@/components/NavigationRow";
import WorkspaceHeader from "@/components/WorkspaceHeader";
import TableView from "@/components/Table";
import DocumentView from "@/components/DocumentView";
import CreateModal from "@/components/ui/modal";

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>(MOCK_DOCS);
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>("home");
  const [activeLabel, setActiveLabel] = useState<string>("Label 5");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  useEffect(() => {
    const stored = localStorage.getItem("documents");
    if (stored) {
      setDocuments(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);

  // Filter logic
  const filteredDocs = useMemo(() => {
    return documents.filter(
      (doc) =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.admin.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [documents, searchTerm]);

  // Pagination logic
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage);
  const currentDocs = filteredDocs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleTabSelect = (id: string) => {
    setActiveTabId(id);
    if (id === "home") {
      setCurrentPage(1);
      setSearchTerm("");
    }
  };

  const handleTabClose = (id: string) => {
    const newTabs = tabs.filter((t) => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId("home");
    }
  };

  const handleOpenDoc = (doc: Document) => {
    const existingTab = tabs.find((t) => t.id === doc.id);
    if (existingTab) {
      setActiveTabId(doc.id);
      return;
    }

    const newTab: Tab = {
      id: doc.id,
      type: "document",
      name: doc.name,
      documentId: doc.id,
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(doc.id);
  };

  const handleCreateDoc = (name: string, desc: string) => {
    const newDoc: Document = {
      id: Date.now().toString(),
      name,
      updated: "Just now",
      admin: "You",
      status: "In use",
      description: desc || "No description provided.",
    };
    setDocuments([newDoc, ...documents]);
    // handleOpenDoc(newDoc);
    setIsModalOpen(false);
  };

  const isHomeView = activeTabId === "home";

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden text-gray-900">
      <GlobalHeader activeLabel={activeLabel} onLabelChange={setActiveLabel} />

      <NavigationRow
        tabs={tabs}
        activeTabId={activeTabId}
        onTabSelect={handleTabSelect}
        onTabClose={handleTabClose}
        onNewClick={() => setIsModalOpen(true)}
      />

      <main className="flex-1 relative overflow-hidden bg-white flex flex-col">
        {isHomeView ? (
          <>
            {/* Header */}
            <WorkspaceHeader
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onNewClick={() => setIsModalOpen(true)}
            />

            {/* Table */}
            <TableView
              documents={currentDocs}
              totalCount={filteredDocs.length}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              onOpenDoc={handleOpenDoc}
            />
          </>
        ) : (
          // Document View
          activeTabId !== "home" && (
            <DocumentView
              doc={documents.find((d) => d.id === activeTabId) || documents[0]}
              logs={MOCK_LOGS}
            />
          )
        )}
      </main>

      {/* Modal */}
      <CreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateDoc}
        activeLabel={activeLabel}
      />
    </div>
  );
}
