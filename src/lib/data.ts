import { Document, ActivityLog } from "./types";

export const MOCK_DOCS: Document[] = [
  {
    id: "1",
    name: "Homepage Redesign",
    updated: "Dec 2",
    admin: "Harris",
    status: "In use",
    description:
      "Need to fix the position of the image. Personalized message is closing after scrolling. Buttons width need to be fixed.",
  },
  {
    id: "2",
    name: "Product Requirements",
    updated: "Dec 8",
    admin: "Sarah",
    status: "Idle",
    description: "Initial draft of the requirements.",
  },
  {
    id: "3",
    name: "API Integration Plan",
    updated: "Dec 21",
    admin: "Mike",
    status: "In use",
    description: "Finalizing the API integration details.",
  },
];

export const MOCK_LOGS: ActivityLog[] = [
  {
    id: "l1",
    action: "Changed description",
    user: "Harris",
    time: "2 mins ago",
  },
  {
    id: "l2",
    action: "Set status to In use",
    user: "Harris",
    time: "5 mins ago",
  },
  { id: "l3", action: "Created document", user: "Harris", time: "1 week ago" },
];
