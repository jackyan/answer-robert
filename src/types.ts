export type UserSegment = 'standard' | 'vip' | 'enterprise';

export interface UserProfile {
    name?: string;
    email?: string;
    company?: string;
    segment: UserSegment;
}

export interface Session {
    id: string;
    token: string;
    status: 'active' | 'completed' | 'expired';
    mode: 'bot' | 'human_queue' | 'human_chat'; // Added for takeover
    startTime: number;
    userProfile: UserProfile;
}

export type QuestionType = 'single' | 'multi' | 'text' | 'date';

export interface QuestionOption {
    value: string;
    label: string;
    nextQuestionId?: string; // Optional branching logic
}

export interface Question {
    id: string;
    text: string;
    type: QuestionType;
    options?: QuestionOption[];
    required?: boolean;
}

export interface Message {
    id: string;
    role: 'user' | 'bot' | 'system';
    content: string;
    type: 'text' | 'card' | 'typing';
    meta?: {
        isKbHit?: boolean;
        isFallback?: boolean;
        source?: string;
        relatedQuestions?: string[];
    };
    cardData?: Question; // If type is 'card'
}

export interface ChatState {
    messages: Message[];
    currentQuestionId: string | null;
    mode: 'bot' | 'human_queue' | 'human_chat'; // Added for takeover
    answers: Record<string, any>;
    progress: number;
    isTyping: boolean;
}
