export interface Document {
  id: string;
  name: string;
  updated: string;
  admin: string;
  status: "In use" | "Idle";
  description: string;
}
export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  time: string;
}
export type TabType = "label" | "document";
export interface Tab {
  id: string;
  type: TabType;
  name: string;
  documentId?: string;
}
