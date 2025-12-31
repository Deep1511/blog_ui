"use client";

import { useState, useMemo } from "react";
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

  // Tabs now only hold open documents, not static labels
  const [tabs, setTabs] = useState<Tab[]>([]);

  // Default to 'home'
  const [activeTabId, setActiveTabId] = useState<string>("home");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Search & Pagination State ---
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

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

  // Handlers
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
    // If we closed the active tab, switch back to Home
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
    handleOpenDoc(newDoc);
    setIsModalOpen(false);
  };

  // View Logic: Check if we are on Home or a Document
  const isHomeView = activeTabId === "home";

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden text-gray-900">
      {/* --- 1. GLOBAL HEADER --- */}
      <GlobalHeader />

      {/* --- 2. NAVIGATION ROW --- */}
      <NavigationRow
        tabs={tabs}
        activeTabId={activeTabId}
        onTabSelect={handleTabSelect}
        onTabClose={handleTabClose}
        onNewClick={() => setIsModalOpen(true)}
      />

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 relative overflow-hidden bg-white flex flex-col">
        {isHomeView ? (
          <>
            {/* --- 3. WORKSPACE HEADER --- */}
            <WorkspaceHeader
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onNewClick={() => setIsModalOpen(true)}
            />

            {/* --- 4. TABLE CONTENT --- */}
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

      {/* --- MODAL --- */}
      <CreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateDoc}
      />
    </div>
  );
}
