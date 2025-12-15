"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function CategoriesPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState<any>(null); // null or category object
    const [form, setForm] = useState({ name: '', description: '', slug: '' });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = () => {
        api.get('/categories').then(res => setCategories(res.data));
    };

    const handleDelete = async (id: number) => {
        if (confirm("Delete this category?")) {
            await api.delete(`/categories/${id}`);
            loadCategories();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = { ...form };
            if (!data.slug) data.slug = data.name.toLowerCase().replace(/ /g, '-');

            if (isEditing) {
                await api.put(`/categories/${isEditing.id}`, data);
            } else {
                await api.post('/categories', data);
            }
            loadCategories();
            setForm({ name: '', description: '', slug: '' });
            setIsEditing(null);
        } catch (error) {
            alert("Error saving category");
        }
    };

    const startEdit = (cat: any) => {
        setIsEditing(cat);
        setForm({ name: cat.name, description: cat.description || '', slug: cat.slug });
    };

    const cancelEdit = () => {
        setIsEditing(null);
        setForm({ name: '', description: '', slug: '' });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Categories</h1>

            {/* Form */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">{isEditing ? 'Edit Category' : 'Add New Category'}</h2>
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="w-full md:w-1/3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input 
                            value={form.name}
                            onChange={e => setForm({...form, name: e.target.value})}
                            className="w-full border border-gray-300 rounded-md p-2"
                            required
                        />
                    </div>
                    <div className="w-full md:w-1/3">
                         <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <input 
                            value={form.description}
                            onChange={e => setForm({...form, description: e.target.value})}
                            className="w-full border border-gray-300 rounded-md p-2"
                        />
                    </div>
                    <div className="flex space-x-2">
                        <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">
                            {isEditing ? 'Update' : 'Create'}
                        </button>
                        {isEditing && (
                            <button type="button" onClick={cancelEdit} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Products</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {categories.map((cat) => (
                            <tr key={cat.id}>
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{cat.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cat.slug}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cat._count?.products || 0}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => startEdit(cat)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        <Edit className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDelete(cat.id)} className="text-red-600 hover:text-red-900">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
