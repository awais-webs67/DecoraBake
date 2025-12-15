"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { Trash2, ArrowRight } from "lucide-react";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything sweet yet.</p>
                <Link href="/products" className="inline-block bg-pink-600 text-white px-8 py-3 rounded-full hover:bg-pink-700 font-semibold">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-2/3">
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="text-left py-4 px-6 text-gray-500 font-medium">Product</th>
                                    <th className="text-center py-4 px-6 text-gray-500 font-medium">Quantity</th>
                                    <th className="text-right py-4 px-6 text-gray-500 font-medium">Total</th>
                                    <th className="py-4 px-6"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {items.map((item) => (
                                    <tr key={item.productId}>
                                        <td className="py-6 px-6">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                                    {item.image ? (
                                                        <img src={`http://localhost:5000${item.image}`} alt={item.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Img</div>
                                                    )}
                                                </div>
                                                <div>
                                                    <Link href={`/products/${item.productId}`} className="font-medium text-gray-900 hover:text-pink-600">
                                                        {item.name}
                                                    </Link>
                                                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-6 text-center">
                                            <div className="inline-flex border border-gray-300 rounded-md">
                                                <button 
                                                    className="px-2 py-1 hover:bg-gray-100"
                                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                                >-</button>
                                                <span className="px-3 py-1 min-w-[32px]">{item.quantity}</span>
                                                <button 
                                                    className="px-2 py-1 hover:bg-gray-100"
                                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                                >+</button>
                                            </div>
                                        </td>
                                        <td className="py-6 px-6 text-right font-medium text-gray-900">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>
                                        <td className="py-6 px-6 text-right">
                                            <button 
                                                onClick={() => removeFromCart(item.productId)}
                                                className="text-gray-400 hover:text-red-500"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-6 flex justify-between">
                        <button onClick={clearCart} className="text-red-500 text-sm hover:underline">Clear Cart</button>
                        <Link href="/products" className="text-pink-600 text-sm hover:underline">Continue Shopping</Link>
                    </div>
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="border-t border-gray-100 pt-4 flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link 
                            href="/checkout"
                            className="block w-full bg-pink-600 text-white text-center py-3 rounded-md hover:bg-pink-700 font-semibold shadow-md transition-colors"
                        >
                            Proceed to Checkout
                        </Link>
                        <div className="mt-4 text-center">
                            <span className="text-xs text-gray-400 flex items-center justify-center">
                                <ShieldCheck className="w-3 h-3 mr-1" /> Secure Checkout
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { ShieldCheck } from "lucide-react";
