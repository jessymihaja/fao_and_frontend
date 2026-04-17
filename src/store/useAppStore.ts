import { create } from 'zustand'

interface ChatMessage { role: 'bot' | 'user'; text: string; links?: { label: string; to: string }[] }

interface AppState {
  heroSlide: number
  setHeroSlide: (n: number) => void
  chatOpen: boolean
  setChatOpen: (v: boolean) => void
  chatMessages: ChatMessage[]
  addChatMessage: (m: ChatMessage) => void
  clearChat: () => void
}

export const useAppStore = create<AppState>((set) => ({
  heroSlide: 0,
  setHeroSlide: (heroSlide) => set({ heroSlide }),
  chatOpen: false,
  setChatOpen: (chatOpen) => set({ chatOpen }),
  chatMessages: [],
  addChatMessage: (m) => set(s => ({ chatMessages: [...s.chatMessages, m] })),
  clearChat: () => set({ chatMessages: [] }),
}))