'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useSessionStore } from '@/store/useStore';
import { MockApi } from '@/services/mock-api';
import { Button, Card, Typography, Spin, Alert } from 'antd';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

export default function LandingPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = use(params);
    const router = useRouter();
    const { setSession } = useSessionStore();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const initSession = async () => {
            try {
                const session = await MockApi.validateToken(token);
                if (session) {
                    setSession(session);
                } else {
                    setError('Invalid or expired token. Please check your link.');
                }
            } catch (err) {
                setError('System unavailable. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        initSession();
    }, [token, setSession]);

    const handleStart = () => {
        router.push(`/s/${token}/chat`);
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <Spin size="large" tip="Verifying your access...">
                    <div className="p-12" />
                </Spin>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50 p-4">
                <Card className="w-full max-w-md text-center shadow-lg">
                    <Alert message="Access Denied" description={error} type="error" showIcon />
                    <Button className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 to-indigo-50">
            {/* Header */}
            <header className="p-6 flex justify-between items-center">
                <div className="font-bold text-xl text-indigo-600">SmartAssist</div>
                <ShieldCheck className="text-green-600 w-6 h-6" />
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <Card className="w-full max-w-md shadow-xl border-0 rounded-2xl overflow-hidden animate-fadeIn">
                    <div className="h-32 bg-indigo-600 flex items-center justify-center mb-6 -mx-6 -mt-6">
                        <Text className="text-white text-lg opacity-90">Exclusive Invitation</Text>
                    </div>

                    <Title level={2} className="mb-2">Welcome Back!</Title>
                    <Paragraph className="text-gray-500 mb-8">
                        We have prepared a personalized consultation session for you based on your profile.
                    </Paragraph>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg text-left">
                            <ShieldCheck className="text-indigo-500 w-5 h-5" />
                            <div className="text-sm">
                                <div className="font-medium text-gray-900">Secure & Confidential</div>
                                <div className="text-gray-500">Your responses are encrypted.</div>
                            </div>
                        </div>
                    </div>

                </Card>
            </main>

            {/* Sticky Footer */}
            <footer className="p-6 bg-white border-t sticky bottom-0 z-10 w-full flex justify-center">
                <div className="w-full max-w-md">
                    <Button type="primary" size="large" block onClick={handleStart} className="h-12 text-lg font-medium rounded-xl shadow-indigo-200 shadow-lg flex items-center justify-center gap-2">
                        Start Session <ArrowRight className="w-4 h-4" />
                    </Button>
                    <div className="mt-3 text-center text-xs text-gray-400">
                        Privacy Policy · Terms of Service
                    </div>
                </div>
            </footer>
        </div>
    );
}
