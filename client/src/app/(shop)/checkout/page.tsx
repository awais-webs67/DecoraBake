"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useForm } from "react-hook-form";

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success

    if (items.length === 0 && step !== 3) {
        if (typeof window !== 'undefined') router.push('/cart');
        return null;
    }

    const onSubmit = async (data: any) => {
        if (step === 1) {
            setStep(2);
            return;
        }
        
        // Step 2: Payment (Mock)
        setLoading(true);
        try {
            const orderData = {
                items: items.map(i => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
                totalAmount: cartTotal,
                shippingAddress: {
                    name: data.fullName,
                    address: data.address,
                    city: data.city,
                    zip: data.zip,
                    country: "Australia"
                },
                paymentMethod: data.paymentMethod,
                guestEmail: data.email
            };

            await api.post('/orders', orderData);
            clearCart();
            setStep(3);
        } catch (error) {
            console.error("Order failed", error);
            alert("Something went wrong processing your order.");
        } finally {
            setLoading(false);
        }
    };

    if (step === 3) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Confirmed!</h1>
                <p className="text-gray-600 mb-8">Thank you for your purchase. We've sent a confirmation email.</p>
                <button onClick={() => router.push('/')} className="bg-pink-600 text-white px-8 py-3 rounded-full hover:bg-pink-700">
                    Return Home
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
            
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-2/3">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        {step === 1 && (
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-6">Shipping Information</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input {...register("email", { required: "Email is required" })} className="w-full border border-gray-300 rounded-md p-2" type="email" />
                                        {errors.email && <span className="text-red-500 text-xs">{errors.email.message as string}</span>}
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                        <input {...register("fullName", { required: true })} className="w-full border border-gray-300 rounded-md p-2" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                        <input {...register("address", { required: true })} className="w-full border border-gray-300 rounded-md p-2" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                        <input {...register("city", { required: true })} className="w-full border border-gray-300 rounded-md p-2" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                        <input {...register("zip", { required: true })} className="w-full border border-gray-300 rounded-md p-2" />
                                    </div>
                                </div>
                                <div className="mt-8 flex justify-end">
                                    <button type="submit" className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700 font-semibold">
                                        Continue to Payment
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Method</h2>
                                <div className="space-y-4 mb-8">
                                    <label className="flex items-center p-4 border rounded-md cursor-pointer hover:bg-gray-50">
                                        <input type="radio" value="credit_card" {...register("paymentMethod")} defaultChecked className="mr-3" />
                                        <span className="font-medium">Credit Card (Stripe)</span>
                                    </label>
                                    <label className="flex items-center p-4 border rounded-md cursor-pointer hover:bg-gray-50">
                                        <input type="radio" value="paypal" {...register("paymentMethod")} className="mr-3" />
                                        <span className="font-medium">PayPal</span>
                                    </label>
                                    <label className="flex items-center p-4 border rounded-md cursor-pointer hover:bg-gray-50">
                                        <input type="radio" value="afterpay" {...register("paymentMethod")} className="mr-3" />
                                        <span className="font-medium">Afterpay</span>
                                    </label>
                                </div>
                                <div className="flex justify-between items-center">
                                    <button type="button" onClick={() => setStep(1)} className="text-gray-600 hover:underline">
                                        Back to Shipping
                                    </button>
                                    <button type="submit" disabled={loading} className="bg-pink-600 text-white px-8 py-3 rounded-md hover:bg-pink-700 font-semibold disabled:opacity-50">
                                        {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <h3 className="font-bold text-gray-800 mb-4">Order Summary</h3>
                        <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                            {items.map(item => (
                                <div key={item.productId} className="flex justify-between text-sm">
                                    <span className="flex-1 pr-4">{item.name} x {item.quantity}</span>
                                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
