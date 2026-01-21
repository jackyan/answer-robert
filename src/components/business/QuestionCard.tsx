'use client';

import { Question } from '@/types';
import { Button, Radio, Checkbox, Input, DatePicker, Space } from 'antd';
import { useState } from 'react';
import type { RadioChangeEvent } from 'antd';

interface QuestionCardProps {
    question: Question;
    onAnswer: (answer: any) => void;
    disabled?: boolean;
}

export const QuestionCard = ({ question, onAnswer, disabled }: QuestionCardProps) => {
    const [value, setValue] = useState<any>(null);

    const handleSubmit = () => {
        onAnswer(value);
    };

    const renderInput = () => {
        switch (question.type) {
            case 'single':
                return (
                    <Radio.Group onChange={(e: RadioChangeEvent) => setValue(e.target.value)} value={value} disabled={disabled} className="flex flex-col gap-3">
                        {question.options?.map(opt => (
                            <Radio key={opt.value} value={opt.value} className="bg-white p-3 border rounded-lg hover:border-indigo-400 transition-colors w-full">
                                {opt.label}
                            </Radio>
                        ))}
                    </Radio.Group>
                );
            case 'multi':
                return (
                    <Checkbox.Group onChange={(vals) => setValue(vals)} value={value} disabled={disabled} className="flex flex-col gap-3">
                        {question.options?.map(opt => (
                            <Checkbox key={opt.value} value={opt.value} className="bg-white p-3 border rounded-lg hover:border-indigo-400 transition-colors w-full ml-0">
                                {opt.label}
                            </Checkbox>
                        ))}
                    </Checkbox.Group>
                );
            case 'text':
                return <Input disabled={disabled} onChange={e => setValue(e.target.value)} placeholder="Type your answer..." />;
            case 'date':
                return <DatePicker disabled={disabled} onChange={(_, dateString) => setValue(dateString)} className="w-full" />;
            default:
                return null;
        }
    };

    if (disabled) {
        return (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 opacity-80">
                <div className="font-medium text-gray-900 mb-2">{question.text}</div>
                <div className="text-gray-600 italic">Answered</div>
            </div>
        )
    }

    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-50 animate-fadeIn my-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.text}</h3>
            <div className="mb-4">
                {renderInput()}
            </div>
            <Button type="primary" onClick={handleSubmit} disabled={!value} block className="h-10">
                Confirm Choice
            </Button>
        </div>
    );
};
