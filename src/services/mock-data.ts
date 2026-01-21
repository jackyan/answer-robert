import { Question, UserProfile } from '@/types';

// Mock Tokens
export const MOCK_TOKENS: Record<string, { status: 'active' | 'expired' | 'invalid', profile: UserProfile }> = {
    'vip-token-123': {
        status: 'active',
        profile: {
            segment: 'vip',
            company: 'Tech Corp',
        }
    },
    'std-token-456': {
        status: 'active',
        profile: {
            segment: 'standard',
        }
    },
    'expired-token': {
        status: 'expired',
        profile: {
            segment: 'standard',
        }
    }
};

// Preset Questions
export const PRESET_QUESTIONS: Question[] = [
    {
        id: 'q1',
        text: 'What is your primary goal for this quarter?',
        type: 'single',
        options: [
            { value: 'growth', label: 'User Growth' },
            { value: 'efficiency', label: 'Operational Efficiency' },
            { value: 'cost', label: 'Cost Reduction' },
        ],
        required: true,
    },
    {
        id: 'q2',
        text: 'What is your estimated budget range?',
        type: 'single',
        options: [
            { value: 'under-10k', label: 'Under $10k' },
            { value: '10k-50k', label: '$10k - $50k' },
            { value: '50k-plus', label: '$50k+' },
        ],
        required: true,
    },
    {
        id: 'q3',
        text: 'When do you plan to start the project?',
        type: 'date',
        required: true,
    },
];

// Mock Knowledge Base
export const KB_Snippets: Record<string, string> = {
    'pricing': 'Our pricing starts at $99/seat/month for the Standard plan.',
    'sso': 'Yes, we support SAML 2.0 and OIDC for Enterprise plans.',
    'security': 'We are SOC2 Type II compliant and encrypt data at rest.',
};
