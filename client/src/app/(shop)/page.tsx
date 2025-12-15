import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-pink-50 flex items-center justify-center overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center"></div>
        
        <div className="container mx-auto px-4 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">Create Sweet Masterpieces</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your premium destination for professional cake decorating supplies, tools, and ingredients.
          </p>
          <Link href="/products" className="inline-flex items-center px-8 py-4 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700 transition-colors shadow-lg text-lg">
            Shop Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Edibles', 'Tools', 'Packaging', 'Decorations'].map((cat) => (
                <Link key={cat} href={`/products?category=${cat.toLowerCase()}`} className="group relative h-64 rounded-xl overflow-hidden shadow-md cursor-pointer bg-white">
                    <div className="absolute inset-0 bg-gray-200 group-hover:scale-105 transition-transform duration-300">
                        {/* Placeholder for category image */}
                        <div className="flex items-center justify-center h-full text-gray-400">
                            Image
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        <h3 className="text-white text-xl font-bold">{cat}</h3>
                    </div>
                </Link>
            ))}
        </div>
      </section>

      {/* Featured Products Placeholder */}
      <section className="container mx-auto px-4 bg-white p-8 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">New Arrivals</h2>
            <Link href="/products" className="text-pink-600 font-medium hover:underline">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="group">
                    <div className="bg-gray-100 rounded-lg aspect-square mb-4 relative overflow-hidden">
                        {/* Image Placeholder */}
                    </div>
                    <h3 className="font-medium text-gray-900 group-hover:text-pink-600 transition-colors">Premium Cake Tool {i}</h3>
                    <p className="text-gray-500">$24.99</p>
                </div>
            ))}
        </div>
      </section>
      
      {/* AI Chat Teaser */}
      <section className="container mx-auto px-4 py-12 bg-pink-100 rounded-2xl flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-6 md:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Expert Advice?</h2>
              <p className="text-lg text-gray-700 mb-6">Our AI Cake Expert is here to help you choose the right tools and answer your baking questions in any language.</p>
              <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800">
                  Ask a Question
              </button>
          </div>
          <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg">
                  {/* Icon */}
                  <span className="text-4xl">🤖</span>
              </div>
          </div>
      </section>
    </div>
  );
}
