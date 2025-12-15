"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Mail, ShoppingBag } from "lucide-react";

export default function CustomersPage() {
    const [customers, setCustomers] = useState<any[]>([]);

    useEffect(() => {
        api.get('/auth/users').then(res => setCustomers(res.data));
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Customers</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {customers.map((customer) => (
                            <tr key={customer.id}>
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                    {customer.name || 'N/A'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500 flex items-center">
                                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                    {customer.email}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        <ShoppingBag className="w-3 h-3 mr-1" />
                                        {customer._count?.orders || 0}
                                     </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                    {new Date(customer.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
