"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Save, Lock, CreditCard } from "lucide-react";
import { useForm } from "react-hook-form";

export default function SettingsPage() {
    const { register, handleSubmit, reset } = useForm();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/settings').then(res => reset(res.data));
    }, [reset]);

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            await api.post('/settings', data);
            alert("Settings saved successfully");
        } catch (error) {
            alert("Error saving settings");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Store Settings</h1>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* General Settings */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 border-b pb-2">General Configuration</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                            <input {...register("storeName")} className="w-full border border-gray-300 rounded-md p-2" placeholder="DecoraBake" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
                            <input {...register("supportEmail")} className="w-full border border-gray-300 rounded-md p-2" type="email" />
                        </div>
                    </div>
                </div>

                {/* Payment Settings */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex items-center mb-4 border-b pb-2">
                        <CreditCard className="w-5 h-5 mr-2 text-gray-600" />
                        <h2 className="text-lg font-semibold">Payment Gateways</h2>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                            <h3 className="font-medium text-gray-900 mb-3">Stripe Configuration</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Public Key</label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                        <input {...register("stripePublicKey")} className="w-full border border-gray-300 rounded-md pl-10 p-2" type="password" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Secret Key</label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                        <input {...register("stripeSecretKey")} className="w-full border border-gray-300 rounded-md pl-10 p-2" type="password" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                            <h3 className="font-medium text-gray-900 mb-3">PayPal Configuration</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Client ID</label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                        <input {...register("paypalClientId")} className="w-full border border-gray-300 rounded-md pl-10 p-2" type="password" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Secret</label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                        <input {...register("paypalSecret")} className="w-full border border-gray-300 rounded-md pl-10 p-2" type="password" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button type="submit" disabled={loading} className="flex items-center space-x-2 bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 disabled:opacity-50">
                        <Save className="w-4 h-4" />
                        <span>{loading ? 'Saving...' : 'Save Settings'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
}
