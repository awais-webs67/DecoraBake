import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/shared/Header';
import Footer from './components/shared/Footer';
import Chatbot from './components/shared/Chatbot';
import HomePage from './pages/customer/HomePage';

// Placeholder components for other routes
const ProductsPage = () => <div className="container-custom py-16"><h1 className="text-3xl font-bold">Products Page (Coming Soon)</h1></div>;
const CartPage = () => <div className="container-custom py-16"><h1 className="text-3xl font-bold">Shopping Cart (Coming Soon)</h1></div>;
const CheckoutPage = () => <div className="container-custom py-16"><h1 className="text-3xl font-bold">Checkout (Coming Soon)</h1></div>;
const AdminLogin = () => <div className="container-custom py-16"><h1 className="text-3xl font-bold">Admin Login (Coming Soon)</h1></div>;
const AdminDashboard = () => <div className="container-custom py-16"><h1 className="text-3xl font-bold">Admin Dashboard (Coming Soon)</h1></div>;

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductsPage />} />
            <Route path="/categories" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/about" element={<div className="container-custom py-16"><h1>About Us</h1></div>} />
            <Route path="/contact" element={<div className="container-custom py-16"><h1>Contact Us</h1></div>} />
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;
