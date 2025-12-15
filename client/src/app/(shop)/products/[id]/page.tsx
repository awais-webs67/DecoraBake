"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useParams } from "next/navigation";
import { Star, Truck, ShieldCheck, Heart } from "lucide-react";

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const { addToCart } = useCart();

    useEffect(() => {
        if (id) {
            api.get(`/products/${id}`)
                .then(res => {
                    setProduct(res.data);
                    setLoading(false);
                })
                .catch(err => setLoading(false));
        }
    }, [id]);

    if (loading) return <div className="p-12 text-center">Loading...</div>;
    if (!product) return <div className="p-12 text-center">Product not found</div>;

    const images = product.images ? JSON.parse(product.images) : [];
    const currentPrice = product.salePrice || product.price;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Images */}
                <div className="space-y-4">
                    <div className="bg-white rounded-lg aspect-square overflow-hidden border border-gray-200">
                        {images.length > 0 ? (
                            <img 
                                src={`http://localhost:5000${images[activeImage]}`} 
                                alt={product.name} 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                No Image Available
                            </div>
                        )}
                    </div>
                    {images.length > 1 && (
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                            {images.map((img: string, index: number) => (
                                <button 
                                    key={index} 
                                    onClick={() => setActiveImage(index)}
                                    className={`w-20 h-20 rounded-md overflow-hidden border-2 ${activeImage === index ? 'border-pink-500' : 'border-transparent'}`}
                                >
                                    <img src={`http://localhost:5000${img}`} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center space-x-2 mb-4">
                        <div className="flex text-yellow-400">
                            {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                        <span className="text-sm text-gray-500">(12 Reviews)</span>
                    </div>

                    <div className="mb-6">
                        {product.salePrice ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl font-bold text-red-600">${Number(product.salePrice).toFixed(2)}</span>
                                <span className="text-xl text-gray-400 line-through">${Number(product.price).toFixed(2)}</span>
                                <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded">SAVE {(100 - (Number(product.salePrice) / Number(product.price) * 100)).toFixed(0)}%</span>
                            </div>
                        ) : (
                            <span className="text-3xl font-bold text-gray-900">${Number(product.price).toFixed(2)}</span>
                        )}
                    </div>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {product.description || "No description available."}
                    </p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex border border-gray-300 rounded-md">
                                <button 
                                    className="px-3 py-2 hover:bg-gray-100"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                >-</button>
                                <input 
                                    type="number" 
                                    value={quantity} 
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    className="w-12 text-center border-x border-gray-300 py-2 focus:outline-none" 
                                />
                                <button 
                                    className="px-3 py-2 hover:bg-gray-100"
                                    onClick={() => setQuantity(quantity + 1)}
                                >+</button>
                            </div>
                            <button 
                                onClick={() => addToCart(product, quantity)}
                                className="flex-1 bg-pink-600 text-white px-8 py-3 rounded-md hover:bg-pink-700 font-semibold shadow-md transition-transform active:scale-95"
                            >
                                Add to Cart
                            </button>
                            <button className="p-3 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-400 hover:text-red-500">
                                <Heart className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6 space-y-4">
                        <div className="flex items-center text-sm text-gray-600">
                            <Truck className="w-5 h-5 mr-3 text-pink-500" />
                            <span>Free shipping on orders over $150</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <ShieldCheck className="w-5 h-5 mr-3 text-pink-500" />
                            <span>Secure payment & buyer protection</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
