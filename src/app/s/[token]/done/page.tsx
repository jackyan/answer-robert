'use client';

import { Result, Button } from 'antd';
import { useRouter } from 'next/navigation';

export default function CompletionPage() {
    const router = useRouter();

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Result
                status="success"
                title="Submission Received!"
                subTitle="Thank you. Our expert consultant will review your profile and contact you within 24 hours via WhatsApp."
                extra={[
                    <Button type="primary" key="home" onClick={() => window.location.href = '/'}>
                        Visit Website
                    </Button>,
                    <Button key="close" onClick={() => window.close()}>
                        Close
                    </Button>,
                ]}
                className="bg-white p-8 rounded-2xl shadow-sm"
            />
        </div>
    );
}
