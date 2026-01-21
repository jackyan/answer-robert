import { MOCK_TOKENS, KB_Snippets, PRESET_QUESTIONS } from './mock-data';
import { Session, Message } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export const MockApi = {
    validateToken: async (token: string): Promise<Session | null> => {
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate latency
        const data = MOCK_TOKENS[token];
        if (!data || data.status !== 'active') return null;

        return {
            id: uuidv4(),
            token,
            status: 'active',
            startTime: Date.now(),
            userProfile: data.profile,
        };
    },

    getNextQuestion: async (currentQuestionId: string | null): Promise<any> => {
        if (!currentQuestionId) return PRESET_QUESTIONS[0]; // Start

        const currentIndex = PRESET_QUESTIONS.findIndex(q => q.id === currentQuestionId);
        if (currentIndex >= 0 && currentIndex < PRESET_QUESTIONS.length - 1) {
            return PRESET_QUESTIONS[currentIndex + 1];
        }
        return null; // Finished
    },

    searchKB: async (query: string): Promise<{ text: string, type: 'kb' | 'search' }> => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Simple keyword matching for mock
        const lowerQuery = query.toLowerCase();
        for (const [key, value] of Object.entries(KB_Snippets)) {
            if (lowerQuery.includes(key)) {
                return { text: value, type: 'kb' };
            }
        }

        // Fallback
        return {
            text: `Mock Result: I found some public info about "${query}". (This is a search fallback disclaimer)`,
            type: 'search'
        };
    }
};
