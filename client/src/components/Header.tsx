"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useCart } from '@/context/CartContext';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const router = useRouter();
    const { cartCount } = useCart();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        router.push('/login');
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-pink-500">
                    DecoraBake
                </Link>

                {/* Search Bar - Hidden on mobile for simplicity in this MVP */}
                <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
                    <input 
                        type="text" 
                        placeholder="Search for products..." 
                        className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
                </div>

                {/* Navigation Icons */}
                <div className="flex items-center space-x-6 text-gray-600">
                    <Link href="/cart" className="relative hover:text-pink-500">
                        <ShoppingCart className="w-6 h-6" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    
                    {user ? (
                        <div className="relative group">
                            <button className="flex items-center space-x-1 hover:text-pink-500">
                                <User className="w-6 h-6" />
                                <span className="hidden md:inline text-sm">{user.name}</span>
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg hidden group-hover:block">
                                {user.role === 'ADMIN' && (
                                    <Link href="/admin" className="block px-4 py-2 hover:bg-gray-50">Admin Panel</Link>
                                )}
                                <Link href="/profile" className="block px-4 py-2 hover:bg-gray-50">Profile</Link>
                                <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-red-500">Logout</button>
                            </div>
                        </div>
                    ) : (
                        <Link href="/login" className="hover:text-pink-500 flex items-center">
                            <User className="w-6 h-6 md:mr-1" />
                            <span className="hidden md:inline">Login</span>
                        </Link>
                    )}

                    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t p-4">
                     <nav className="flex flex-col space-y-3">
                        <Link href="/products" className="text-gray-700 hover:text-pink-500">All Products</Link>
                        <Link href="/categories" className="text-gray-700 hover:text-pink-500">Categories</Link>
                        <Link href="/about" className="text-gray-700 hover:text-pink-500">About Us</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-pink-500">Contact</Link>
                     </nav>
                </div>
            )}

            {/* Desktop Nav Bar */}
            <div className="hidden md:block bg-pink-50 border-t border-pink-100">
                <div className="container mx-auto px-4">
                    <nav className="flex space-x-8 py-3 text-sm font-medium text-gray-700">
                        <Link href="/products" className="hover:text-pink-600">Shop All</Link>
                        <Link href="/products?category=edibles" className="hover:text-pink-600">Edibles</Link>
                        <Link href="/products?category=tools" className="hover:text-pink-600">Tools</Link>
                        <Link href="/products?category=packaging" className="hover:text-pink-600">Packaging</Link>
                        <Link href="/products?category=decorations" className="hover:text-pink-600">Decorations</Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}
