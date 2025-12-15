"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { DollarSign, ShoppingBag, Package, AlertCircle } from "lucide-react";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalOrders: 0,
        totalSales: 0,
        totalProducts: 0,
        lowStock: 0
    });

    useEffect(() => {
        api.get('/orders/analytics')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Sales" 
                    value={`$${stats.totalSales.toFixed(2)}`} 
                    icon={DollarSign} 
                    color="bg-green-500" 
                />
                <StatCard 
                    title="Total Orders" 
                    value={stats.totalOrders} 
                    icon={ShoppingBag} 
                    color="bg-blue-500" 
                />
                <StatCard 
                    title="Total Products" 
                    value={stats.totalProducts} 
                    icon={Package} 
                    color="bg-purple-500" 
                />
                <StatCard 
                    title="Low Stock" 
                    value={stats.lowStock} 
                    icon={AlertCircle} 
                    color="bg-red-500" 
                />
            </div>

            {/* Placeholder for Charts */}
            <div className="bg-white p-6 rounded-lg shadow mt-8">
                <h3 className="text-xl font-semibold mb-4">Sales Overview</h3>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
                    <span className="text-gray-400">Chart Visualization Would Go Here</span>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon, color }: any) {
    return (
        <div className="bg-white rounded-lg shadow p-6 flex items-center">
            <div className={`p-3 rounded-full ${color} bg-opacity-10 mr-4`}>
                <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
            </div>
            <div>
                <p className="text-gray-500 text-sm font-medium">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    );
}
