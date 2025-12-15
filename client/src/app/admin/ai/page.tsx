"use client";

import { useState } from "react";
import api from "@/lib/api";
import { Bot, CheckCircle, XCircle } from "lucide-react";

export default function AIConfigPage() {
    const [status, setStatus] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const testConnection = async () => {
        setLoading(true);
        setStatus(null);
        try {
            const res = await api.get('/ai/test');
            setStatus(res.data.status === 'OK' ? 'success' : 'error');
        } catch (error) {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">AI Configuration</h1>
            
            <div className="bg-white p-6 rounded-lg shadow space-y-6">
                <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                        <Bot className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Gemini AI Integration</h3>
                        <p className="text-gray-500 text-sm">
                            Manage the AI chatbot integration. The system is configured to use Google Gemini with a fallback to LongCat AI (OpenAI compatible).
                        </p>
                    </div>
                </div>

                <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Connection Status</h4>
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={testConnection} 
                            disabled={loading}
                            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 disabled:opacity-50"
                        >
                            {loading ? 'Testing...' : 'Test Connection'}
                        </button>
                        
                        {status === 'success' && (
                            <div className="flex items-center text-green-600">
                                <CheckCircle className="w-5 h-5 mr-1" />
                                <span>Connected Successfully</span>
                            </div>
                        )}
                        
                        {status === 'error' && (
                            <div className="flex items-center text-red-600">
                                <XCircle className="w-5 h-5 mr-1" />
                                <span>Connection Failed</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded text-xs text-gray-500">
                    <p>API Key is configured in environment variables.</p>
                </div>
            </div>
        </div>
    );
}
