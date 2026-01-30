import { create } from "zustand";
import { ChatStore, ChatMessage } from "@/types";

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isOpen: false,
  isLoading: false,
  error: null,

  addMessage: (message) => {
    const newMessage: ChatMessage = {
      ...message,
      id: generateId(),
      timestamp: new Date(),
    };
    set((state) => ({
      messages: [...state.messages, newMessage],
      error: null,
    }));
  },

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),

  openChat: () => set({ isOpen: true }),

  closeChat: () => set({ isOpen: false }),

  clearMessages: () => set({ messages: [], error: null }),
}));

// Selector hooks for optimized re-renders
export const useChatMessages = () => useChatStore((state) => state.messages);
export const useChatOpen = () => useChatStore((state) => state.isOpen);
export const useChatLoading = () => useChatStore((state) => state.isLoading);
export const useChatError = () => useChatStore((state) => state.error);
