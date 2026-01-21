import { create } from 'zustand';
import { ChatState, Message, Session } from '@/types';

interface SessionStore {
    session: Session | null;
    setSession: (session: Session) => void;
    clearSession: () => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
    session: null,
    setSession: (session) => set({ session }),
    clearSession: () => set({ session: null }),
}));

interface ChatStore extends ChatState {
    addMessage: (message: Message) => void;
    setCurrentQuestionId: (id: string | null) => void;
    setAnswer: (questionId: string, value: any) => void;
    setProgress: (progress: number) => void;
    setTyping: (isTyping: boolean) => void;
    setMode: (mode: ChatState['mode']) => void; // Added action
    resetChat: () => void;
}

const initialState: ChatState = {
    messages: [],
    currentQuestionId: null,
    mode: 'bot', // Initial mode
    answers: {},
    progress: 0,
    isTyping: false,
};

export const useChatStore = create<ChatStore>((set) => ({
    ...initialState,
    addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
    setCurrentQuestionId: (id) => set({ currentQuestionId: id }),
    setAnswer: (qId, val) => set((state) => ({ answers: { ...state.answers, [qId]: val } })),
    setProgress: (progress) => set({ progress }),
    setTyping: (isTyping) => set({ isTyping }),
    setMode: (mode) => set({ mode }), // Implementation
    resetChat: () => set(initialState),
}));
