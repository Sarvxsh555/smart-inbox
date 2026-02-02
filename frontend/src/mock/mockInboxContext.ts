// src/mock/mockInboxContext.ts
import { mockEmails } from "./mockEmails";

export const mockInboxContext = {
  emails: mockEmails,
  unreadCount: mockEmails.filter((e) => e.isUnread).length,
  junkStats: {
    promotions: 12,
    newsletters: 5,
  },
};
