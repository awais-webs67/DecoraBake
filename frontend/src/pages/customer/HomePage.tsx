import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { productAPI, categoryAPI, cmsAPI } from '../../services/api';
import { Product, Category, HeroSlider, TrustFeature, Testimonial, PromoSection } from '../../types';
import { useCartStore } from '../../contexts/cartStore';
import toast from 'react-hot-toast';

const HomePage: React.FC = () => {
  const [heroSliders, setHeroSliders] = useState<HeroSlider[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [trustFeatures, setTrustFeatures] = useState<TrustFeature[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [promoSection, setPromoSection] = useState<PromoSection | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    loadContent();
  }, []);

  useEffect(() => {
    if (heroSliders.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSliders.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [heroSliders]);

  const loadContent = async () => {
    try {
      const [
        heroRes,
        trustRes,
        featuredRes,
        categoriesRes,
        productsRes,
        promoRes,
        testimonialsRes
      ] = await Promise.all([
        cmsAPI.getHeroSliders({ enabled: true }),
        cmsAPI.getTrustFeatures({ enabled: true }),
        productAPI.getAll({ featured: true, limit: 6 }),
        categoryAPI.getAll({ active: true }),
        productAPI.getAll({ limit: 8 }),
        cmsAPI.getPromoSections({ enabled: true }),
        cmsAPI.getTestimonials({ enabled: true })
      ]);

      setHeroSliders(heroRes.data);
      setTrustFeatures(trustRes.data);
      setFeaturedProducts(featuredRes.data.products);
      setCategories(categoriesRes.data.slice(0, 6));
      setProducts(productsRes.data.products);
      setPromoSection(promoRes.data[0] || null);
      setTestimonials(testimonialsRes.data);
    } catch (error) {
      console.error('Failed to load content:', error);
    }
  };

  const handleAddToCart = (product: Product) => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const iconMap: any = {
    truck: '🚚',
    shield: '🛡️',
    refresh: '🔄',
    star: '⭐'
  };

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      {heroSliders.length > 0 && (
        <div className="relative h-[500px] md:h-[600px] overflow-hidden bg-gradient-to-br from-primary-100 to-pink-100">
          {heroSliders.map((slider, index) => (
            <motion.div
              key={slider.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentSlide ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 ${index === currentSlide ? 'z-10' : 'z-0'}`}
            >
              <div className="container-custom h-full flex items-center">
                <div className="max-w-2xl">
                  <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-6xl font-bold text-gray-900 mb-4"
                  >
                    {slider.heading}
                  </motion.h1>
                  {slider.description && (
                    <motion.p
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-lg md:text-xl text-gray-700 mb-8"
                    >
                      {slider.description}
                    </motion.p>
                  )}
                  {slider.button_text && slider.button_url && (
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <Link to={slider.button_url} className="btn-primary inline-flex items-center">
                        {slider.button_text}
                        <FiArrowRight className="ml-2" />
                      </Link>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute top-20 right-20 text-6xl animate-float">🧁</div>
              <div className="absolute bottom-40 right-40 text-5xl animate-float-slow">🎂</div>
              <div className="absolute top-40 right-60 text-4xl animate-float">✨</div>
            </motion.div>
          ))}

          {/* Slider Dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
            {heroSliders.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-primary-500 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Trust Features */}
      {trustFeatures.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trustFeatures.map((feature) => (
                <motion.div
                  key={feature.id}
                  whileHover={{ y: -5 }}
                  className="text-center p-6"
                >
                  <div className="text-5xl mb-4">{iconMap[feature.icon] || '✨'}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  {feature.description && (
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="section-heading">Featured Products</h2>
              <p className="text-gray-600">Discover our hand-picked selection of premium cake decorating supplies</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -8 }}
                  className="card"
                >
                  <div className="relative h-64 bg-gray-200">
                    {product.featured_image && (
                      <img
                        src={product.featured_image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {product.sale_price && (
                      <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        SALE
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    {product.short_description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.short_description}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <div>
                        {product.sale_price ? (
                          <div>
                            <span className="text-2xl font-bold text-primary-600">${product.sale_price}</span>
                            <span className="text-sm text-gray-500 line-through ml-2">${product.price}</span>
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="btn-primary text-sm"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/products" className="btn-outline">
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="section-heading">Shop by Category</h2>
              <p className="text-gray-600">Browse our extensive range of cake decorating supplies</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.id}`}
                  className="group"
                >
                  <div className="relative w-32 h-32 mx-auto mb-3 rounded-full overflow-hidden bg-gradient-to-br from-primary-100 to-pink-100 group-hover:shadow-lg transition-shadow">
                    {category.image && (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <h3 className="text-center text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Grid */}
      {products.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="section-heading">Latest Products</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div key={product.id} className="card">
                  <Link to={`/products/${product.slug}`}>
                    <div className="relative h-48 bg-gray-200">
                      {product.featured_image && (
                        <img
                          src={product.featured_image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link to={`/products/${product.slug}`}>
                      <h3 className="font-semibold text-gray-900 mb-2 hover:text-primary-600 transition">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      {product.sale_price ? (
                        <div>
                          <span className="text-lg font-bold text-primary-600">${product.sale_price}</span>
                          <span className="text-xs text-gray-500 line-through ml-1">${product.price}</span>
                        </div>
                      ) : (
                        <span className="text-lg font-bold text-gray-900">${product.price}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Promo Section */}
      {promoSection && (
        <section className="py-20 bg-gradient-to-r from-primary-500 to-pink-600 text-white">
          <div className="container-custom text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{promoSection.heading}</h2>
            {promoSection.text && (
              <p className="text-xl mb-8">{promoSection.text}</p>
            )}
            {promoSection.button_text && promoSection.button_url && (
              <Link
                to={promoSection.button_url}
                className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition inline-flex items-center"
              >
                {promoSection.button_text}
                <FiArrowRight className="ml-2" />
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="section-heading">What Our Customers Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="card p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                        size={20}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.review}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
                      {testimonial.customer_name.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <p className="font-semibold text-gray-900">{testimonial.customer_name}</p>
                      <p className="text-sm text-gray-500">Verified Customer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
