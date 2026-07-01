import type { RootState } from '@/store';

export const selectSearchQuery = (s: RootState) => s.helpSupport.searchQuery;
export const selectExpandedFaqIds = (s: RootState) => s.helpSupport.expandedFaqIds;
export const selectFaqFeedback = (s: RootState) => s.helpSupport.faqFeedbackGiven;
export const selectIsOnline = (s: RootState) => s.helpSupport.isOnline;
export const selectChatWaitMinutes = (s: RootState) => s.helpSupport.chatWaitMinutes;
export const selectChatMessages = (s: RootState) => s.helpSupport.chatMessages;
export const selectAgentTyping = (s: RootState) => s.helpSupport.agentTyping;
export const selectTicketStatus = (s: RootState) => s.helpSupport.ticketStatus;
export const selectQuickReplyLocked = (s: RootState) => s.helpSupport.quickReplyLocked;
