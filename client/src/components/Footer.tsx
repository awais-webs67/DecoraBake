export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-6">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold text-pink-500 mb-4">DecoraBake</h3>
                    <p className="text-gray-400 text-sm">
                        Australian owned and operated. Providing professional cake decorating supplies to Canberra and beyond.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Shop</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-pink-400">New Arrivals</a></li>
                        <li><a href="#" className="hover:text-pink-400">Best Sellers</a></li>
                        <li><a href="#" className="hover:text-pink-400">Sales</a></li>
                        <li><a href="#" className="hover:text-pink-400">Brands</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-pink-400">Contact Us</a></li>
                        <li><a href="#" className="hover:text-pink-400">Shipping Policy</a></li>
                        <li><a href="#" className="hover:text-pink-400">Returns</a></li>
                        <li><a href="#" className="hover:text-pink-400">FAQ</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Stay Connected</h4>
                    <p className="text-sm text-gray-400 mb-4">Subscribe for latest updates and offers.</p>
                    <div className="flex">
                        <input type="email" placeholder="Email Address" className="px-3 py-2 bg-gray-800 text-white rounded-l focus:outline-none w-full" />
                        <button className="bg-pink-600 px-4 py-2 rounded-r hover:bg-pink-700">Join</button>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
                &copy; {new Date().getFullYear()} DecoraBake. All rights reserved.
            </div>
        </footer>
    );
}
