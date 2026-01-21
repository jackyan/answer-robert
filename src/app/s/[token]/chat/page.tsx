'use client';

import { useEffect, useRef, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useSessionStore, useChatStore } from '@/store/useStore';
import { MockApi } from '@/services/mock-api';
import { QuestionCard } from '@/components/business/QuestionCard';
import { Button, Input, Progress, Avatar } from 'antd';
import { Send, ArrowLeft, Bot, User } from 'lucide-react';
import clsx from 'clsx';
import { PRESET_QUESTIONS } from '@/services/mock-data';

export default function ChatPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = use(params);
    const router = useRouter();
    const { session, setSession } = useSessionStore();
    const { messages, addMessage, currentQuestionId, setCurrentQuestionId, setAnswer, progress, setProgress, isTyping, setTyping, mode } = useChatStore();
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);


    const initializedRef = useRef(false);

    useEffect(() => {
        // Redirect if no session (refresh handling not implemented for MVP, assume flow starts at landing)
        if (!session) {
            router.push(`/s/${token}`);
            return;
        }

        // Init first question if empty AND not already initialized
        if (messages.length === 0 && !initializedRef.current) {
            initializedRef.current = true; // Lock immediately

            setTyping(true);
            setTimeout(() => {
                addMessage({ id: 'welcome', role: 'bot', content: 'Hello! I am here to help you find the best solution.', type: 'text' });

                setTimeout(() => {
                    const firstQ = PRESET_QUESTIONS[0];
                    setCurrentQuestionId(firstQ.id);
                    addMessage({ id: firstQ.id, role: 'bot', content: '', type: 'card', cardData: firstQ });
                    setTyping(false);
                }, 800);
            }, 500);
        }
    }, [session, messages.length, token, router, setSession, addMessage, setCurrentQuestionId, setTyping]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);


    const handlePresetAnswer = async (val: any) => {
        if (!currentQuestionId) return;

        // Save Answer
        setAnswer(currentQuestionId, val);

        // Update UI: Mark card as done (in real app, maybe replace card with text summary)
        // For this MVP, we just append a user confirmation message
        addMessage({ id: Date.now().toString(), role: 'user', content: `Selected: ${val}`, type: 'text' });

        setTyping(true);
        setCurrentQuestionId(null); // Clear active card

        // Logic for next question
        const nextQ = await MockApi.getNextQuestion(currentQuestionId);

        if (nextQ) {
            setTimeout(() => {
                setCurrentQuestionId(nextQ.id);
                addMessage({ id: nextQ.id, role: 'bot', content: '', type: 'card', cardData: nextQ });
                setTyping(false);
                setProgress(progress + 25);
            }, 1000);
        } else {
            // Finished
            setTimeout(() => {
                router.push(`/s/${token}/form`);
            }, 1000);
        }
    };

    const handleFreeTextSend = async () => {
        if (!inputText.trim()) return;

        const userMsg = inputText;
        setInputText('');
        addMessage({ id: Date.now().toString(), role: 'user', content: userMsg, type: 'text' });
        setTyping(true);

        // Call Search API
        const response = await MockApi.searchKB(userMsg);

        setTimeout(() => {
            addMessage({
                id: Date.now().toString(),
                role: 'bot',
                content: response.text,
                type: 'text',
                meta: { isFallback: response.type === 'search', isKbHit: response.type === 'kb' }
            });

            setTyping(false);

            // Re-prompt current preset question if interrupted? (Simplified: Just stay)
        }, 1000);
    };

    return (
        <div className="flex flex-col h-screen bg-white">
            {/* Header */}
            <header className="h-16 flex items-center px-4 border-b shrink-0 bg-white z-10 sticky top-0">
                <Button type="text" icon={<ArrowLeft size={20} />} onClick={() => router.back()} />
                <div className="flex-1 mx-4">
                    <Progress percent={progress} showInfo={false} size="small" strokeColor="#4f46e5" />
                </div>
            </header>

            {/* Messages */}
            <main className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={clsx("flex gap-3", msg.role === 'user' ? "justify-end" : msg.role === 'system' ? "justify-center" : "justify-start")}>
                        {msg.role === 'bot' && (
                            <Avatar
                                icon={mode === 'human_chat' ? 'S' : <Bot size={18} />}
                                className={clsx(mode === 'human_chat' ? "bg-green-600" : "bg-indigo-600", "mt-1")}
                            />
                        )}

                        <div className={clsx(
                            msg.role === 'system' ? "w-full text-center" : "max-w-[85%]",
                            msg.type === 'card' ? "w-full max-w-md" : ""
                        )}>
                            {msg.role === 'system' ? (
                                <div className="text-[11px] text-gray-400 uppercase tracking-widest font-bold bg-gray-100 py-1 px-3 rounded-full inline-block">
                                    {msg.content}
                                </div>
                            ) : msg.type === 'text' && (
                                <div className={clsx(
                                    "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                                    msg.role === 'user' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-gray-800 border rounded-tl-none"
                                )}>
                                    {msg.content}
                                    {msg.meta?.isFallback && (
                                        <div className="mt-2 pt-2 border-t border-gray-100 text-xs text-orange-600 flex items-center gap-1">
                                            ⚠️ Info from public web. Ref only.
                                        </div>
                                    )}
                                </div>
                            )}

                            {msg.type === 'card' && msg.cardData && (
                                <QuestionCard
                                    question={msg.cardData}
                                    onAnswer={handlePresetAnswer}
                                    disabled={messages.indexOf(msg) !== messages.length - 1} // Only last card active
                                />
                            )}
                        </div>

                        {msg.role === 'user' && <Avatar icon={<User size={18} />} className="bg-gray-400 mt-1" />}
                    </div>
                ))}

                {isTyping && (
                    <div className="flex gap-3">
                        <Avatar icon={<Bot size={18} />} className="bg-indigo-600 mt-1" />
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none border w-16 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce mr-1"></div>
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce mr-1 delay-75"></div>
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            {/* Input Area */}
            <div className="p-4 bg-white border-t shrink-0 pb-8">
                <div className="flex gap-2 relative">
                    <Input
                        placeholder="Type a message..."
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        onPressEnter={handleFreeTextSend}
                        className="rounded-full pl-4 pr-12 h-12 bg-gray-50 border-gray-200 hover:bg-white focus:bg-white transition-all"
                        disabled={isTyping}
                    />
                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<Send size={18} />}
                        className="absolute right-1 top-1 bg-indigo-600"
                        onClick={handleFreeTextSend}
                    />
                </div>
            </div>
        </div>
    );
}
