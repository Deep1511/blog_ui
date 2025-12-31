import React, { useState } from "react";
import Button from "./button";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string, desc: string) => void;
  activeLabel: string;
}

export default function CreateModal({
  isOpen,
  onClose,
  onCreate,
  activeLabel,
}: ModalProps) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate(name, desc);
      setName("");
      setDesc("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span className="px-2 py-1 border border-gray-300 rounded-md">
            {activeLabel}
          </span>
          <span className="text-gray-400">{">"}</span>
          <span className="text-black font-medium">New</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Give it a name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors text-sm placeholder:text-xl"
              autoFocus
            />
          </div>

          <div>
            <textarea
              placeholder="Write description here"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors text-sm resize-none h-24"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="submit"
              disabled={!name.trim()}
              className="
              bg-[#C7B76C] text-white
              hover:bg-[#C7B76C]
              disabled:bg-[#C7B76C]
                disabled:opacity-50
                disabled:cursor-not-allowed
            "
            >
              Create
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
