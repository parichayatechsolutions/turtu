import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ChatMessage, TicketStatus } from '@/features/account/HelpSupport/Types';

type HelpSupportState = {
  /** FAQ search input text. */
  searchQuery: string;
  /** Currently expanded FAQ ids (multi-open). */
  expandedFaqIds: string[];
  /** FAQ items that have received "helpful" feedback this session. */
  faqFeedbackGiven: Record<string, 'yes' | 'no'>;
  /** Whether the app is online. */
  isOnline: boolean;
  /** Live chat wait time in minutes. */
  chatWaitMinutes: number;
  /** Chat messages for the current session. */
  chatMessages: ChatMessage[];
  /** Whether the agent is currently typing. */
  agentTyping: boolean;
  /** Active ticket status — can flip in real time. */
  ticketStatus: TicketStatus;
  /** Prevents double-tap on quick-reply chips. */
  quickReplyLocked: boolean;
  /** Queued offline feedback to sync when reconnected. */
  offlineFeedbackQueue: Array<{ faqId: string; helpful: boolean }>;
};

const initialState: HelpSupportState = {
  searchQuery: '',
  expandedFaqIds: [],
  faqFeedbackGiven: {},
  isOnline: true,
  chatWaitMinutes: 2,
  chatMessages: [],
  agentTyping: false,
  ticketStatus: 'AGENT REPLYING',
  quickReplyLocked: false,
  offlineFeedbackQueue: [],
};

const helpSupportSlice = createSlice({
  name: 'helpSupport',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleFaq(state, action: PayloadAction<string>) {
      if (state.expandedFaqIds.includes(action.payload)) {
        state.expandedFaqIds = state.expandedFaqIds.filter((id) => id !== action.payload);
      } else {
        state.expandedFaqIds.push(action.payload);
      }
    },
    setFaqFeedback(
      state,
      action: PayloadAction<{ faqId: string; helpful: boolean }>,
    ) {
      const { faqId, helpful } = action.payload;
      state.faqFeedbackGiven[faqId] = helpful ? 'yes' : 'no';
      if (!state.isOnline) {
        state.offlineFeedbackQueue.push({ faqId, helpful });
      }
    },
    setOnline(state, action: PayloadAction<boolean>) {
      state.isOnline = action.payload;
    },
    setChatWaitMinutes(state, action: PayloadAction<number>) {
      state.chatWaitMinutes = action.payload;
    },
    addChatMessage(state, action: PayloadAction<ChatMessage>) {
      state.chatMessages.push(action.payload);
    },
    setAgentTyping(state, action: PayloadAction<boolean>) {
      state.agentTyping = action.payload;
    },
    setTicketStatus(state, action: PayloadAction<TicketStatus>) {
      state.ticketStatus = action.payload;
    },
    lockQuickReply(state) {
      state.quickReplyLocked = true;
    },
    unlockQuickReply(state) {
      state.quickReplyLocked = false;
    },
    clearOfflineFeedbackQueue(state) {
      state.offlineFeedbackQueue = [];
    },
  },
});

export const {
  setSearchQuery,
  toggleFaq,
  setFaqFeedback,
  setOnline,
  setChatWaitMinutes,
  addChatMessage,
  setAgentTyping,
  setTicketStatus,
  lockQuickReply,
  unlockQuickReply,
  clearOfflineFeedbackQueue,
} = helpSupportSlice.actions;

export default helpSupportSlice.reducer;
