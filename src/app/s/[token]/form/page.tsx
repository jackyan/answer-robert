'use client';

import { useRouter } from 'next/navigation';
import { Form, Input, Button, Card, Typography } from 'antd';
import { useSessionStore } from '@/store/useStore';
import { use } from 'react';

const { Title, Text } = Typography;

export default function InfoFormPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = use(params);
    const router = useRouter();
    const { session } = useSessionStore();

    const onFinish = (values: any) => {
        console.log('Form values:', values);
        // Simulate API submit
        setTimeout(() => {
            router.push(`/s/${token}/done`);
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md shadow-lg rounded-2xl">
                <div className="mb-6 text-center">
                    <Title level={3}>Almost Done!</Title>
                    <Text type="secondary">We just need a few contact details to send you the report.</Text>
                </div>

                <Form layout="vertical" onFinish={onFinish} initialValues={{
                    email: session?.userProfile?.email
                }}>
                    <Form.Item name="name" label="Full Name" rules={[{ required: true, message: 'Please enter your name' }]}>
                        <Input size="large" placeholder="John Doe" />
                    </Form.Item>
                    <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
                        <Input size="large" placeholder="john@example.com" />
                    </Form.Item>
                    <Form.Item name="company" label="Company Name">
                        <Input size="large" placeholder="Acme Inc." />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" size="large" block className="mt-4 h-12 bg-indigo-600">
                        Submit & Finish
                    </Button>
                </Form>
            </Card>
        </div>
    );
}
