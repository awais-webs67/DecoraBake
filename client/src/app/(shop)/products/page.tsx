"use client";

import { useEffect, useState, Suspense } from "react";
import api from "@/lib/api";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Filter } from "lucide-react";

function ProductList() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    useEffect(() => {
        setLoading(true);
        let query = '';
        if (category) query += `category=${category}&`;
        if (search) query += `search=${search}&`;

        api.get(`/products?${query}`).then(res => {
            setProducts(res.data);
            setLoading(false);
        });
    }, [category, search]);

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 capitalize">
                        {category || 'All Products'}
                    </h1>
                    <p className="text-gray-500 mt-2">
                        {products.length} products found
                    </p>
                </div>
                {/* Simple Sort/Filter Placeholder */}
                <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} className="animate-pulse">
                            <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <Link href={`/products/${product.id}`} key={product.id} className="group">
                            <div className="bg-white rounded-lg aspect-square mb-4 relative overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-shadow">
                                {product.images && JSON.parse(product.images).length > 0 ? (
                                    <img 
                                        src={`http://localhost:5000${JSON.parse(product.images)[0]}`} 
                                        alt={product.name} 
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                        No Image
                                    </div>
                                )}
                                {product.salePrice && (
                                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        SALE
                                    </span>
                                )}
                            </div>
                            <h3 className="font-medium text-gray-900 group-hover:text-pink-600 transition-colors truncate">
                                {product.name}
                            </h3>
                            <div className="flex items-center space-x-2 mt-1">
                                {product.salePrice ? (
                                    <>
                                        <span className="text-red-500 font-bold">${Number(product.salePrice).toFixed(2)}</span>
                                        <span className="text-gray-400 text-sm line-through">${Number(product.price).toFixed(2)}</span>
                                    </>
                                ) : (
                                    <span className="text-gray-900 font-bold">${Number(product.price).toFixed(2)}</span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
            
            {products.length === 0 && !loading && (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                    <Link href="/products" className="text-pink-600 hover:underline mt-4 inline-block">
                        Clear Filters
                    </Link>
                </div>
            )}
        </>
    );
}

export default function ShopProductsPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <Suspense fallback={<div>Loading products...</div>}>
                <ProductList />
            </Suspense>
        </div>
    );
}
