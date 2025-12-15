"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "@/lib/api";
import { useRouter } from "next/navigation";

export default function ProductForm({ initialData }: { initialData?: any }) {
    const { register, handleSubmit, reset } = useForm({ defaultValues: initialData });
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        api.get('/categories').then(res => setCategories(res.data));
    }, []);

    const onSubmit = async (data: any) => {
        setLoading(true);
        const formData = new FormData();
        
        Object.keys(data).forEach(key => {
            if (key === 'images') {
                if (data.images && data.images.length > 0) {
                     for (let i = 0; i < data.images.length; i++) {
                        formData.append('images', data.images[i]);
                     }
                }
            } else {
                formData.append(key, data[key]);
            }
        });

        // Slug generation if empty
        if (!data.slug) {
            formData.append('slug', data.name.toLowerCase().replace(/ /g, '-'));
        }

        try {
            if (initialData) {
                await api.put(`/products/${initialData.id}`, data); // Put typically sends JSON, for files we need special handling or separate upload.
                // For simplicity in this MVP, I'm just sending JSON for update and skipping file update logic here unless I refactor to always use FormData.
                // Let's assume Update uses JSON and doesn't update images for now to save complexity, or I'd need to change backend to accept multipart for PUT too.
            } else {
                await api.post('/products', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            router.push('/admin/products');
        } catch (error) {
            console.error(error);
            alert("Error saving product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Product Name</label>
                    <input {...register("name", { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Slug</label>
                    <input {...register("slug")} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Auto-generated if empty" />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea {...register("description")} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                    <input type="number" step="0.01" {...register("price", { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Sale Price ($)</label>
                    <input type="number" step="0.01" {...register("salePrice")} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Leave empty if not on sale" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Stock</label>
                    <input type="number" {...register("stock")} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select {...register("categoryId")} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                        <option value="">Select Category</option>
                        {categories.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>
                
                {!initialData && (
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Images</label>
                        <input type="file" multiple {...register("images")} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        <p className="text-xs text-gray-500 mt-1">Upload from local assets.</p>
                    </div>
                )}
            </div>

            <div className="flex justify-end">
                <button type="submit" disabled={loading} className="bg-pink-600 text-white px-6 py-2 rounded-md hover:bg-pink-700 disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save Product'}
                </button>
            </div>
        </form>
    );
}
