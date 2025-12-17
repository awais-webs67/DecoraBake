import 'reflect-metadata';
import { AppDataSource } from '../config/database';
import { Category } from '../entities/Category';
import { Product } from '../entities/Product';
import { HeroSlider } from '../entities/HeroSlider';
import { TrustFeature } from '../entities/TrustFeature';
import { Testimonial } from '../entities/Testimonial';
import { PromoSection } from '../entities/PromoSection';
import { MenuItem } from '../entities/MenuItem';
import { AdminUser } from '../entities/AdminUser';
import { Settings } from '../entities/Settings';
import bcrypt from 'bcryptjs';

const seedDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('✓ Database connected');

    // Clear existing data
    await AppDataSource.getRepository(Product).delete({});
    await AppDataSource.getRepository(Category).delete({});
    await AppDataSource.getRepository(HeroSlider).delete({});
    await AppDataSource.getRepository(TrustFeature).delete({});
    await AppDataSource.getRepository(Testimonial).delete({});
    await AppDataSource.getRepository(PromoSection).delete({});
    await AppDataSource.getRepository(MenuItem).delete({});
    await AppDataSource.getRepository(Settings).delete({});
    console.log('✓ Cleared existing data');

    // Create Admin User
    const adminRepo = AppDataSource.getRepository(AdminUser);
    const existingAdmin = await adminRepo.findOne({ where: { email: 'admin@decorabake.com.au' } });
    
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash('Admin@123456', 10);
      const admin = adminRepo.create({
        email: 'admin@decorabake.com.au',
        name: 'Admin User',
        password_hash: passwordHash
      });
      await adminRepo.save(admin);
      console.log('✓ Admin user created');
    }

    // Seed Categories
    const categoryRepo = AppDataSource.getRepository(Category);
    const categories = await categoryRepo.save([
      {
        name: 'Cake Beads & Sprinkles',
        slug: 'cake-beads-sprinkles',
        description: 'Beautiful cake beads and sprinkles for decorating your cakes',
        image: '/uploads/categories/beads-sprinkles.jpg',
        ordering: 1,
        is_active: true
      },
      {
        name: 'Cake Toppers',
        slug: 'cake-toppers',
        description: 'Stunning cake toppers for every occasion',
        image: '/uploads/categories/cake-toppers.jpg',
        ordering: 2,
        is_active: true
      },
      {
        name: 'Candles & Sparklers',
        slug: 'candles-sparklers',
        description: 'Birthday candles and sparklers to light up your celebration',
        image: '/uploads/categories/candles.jpg',
        ordering: 3,
        is_active: true
      },
      {
        name: 'Fondant Tools',
        slug: 'fondant-tools',
        description: 'Professional fondant tools for cake decorating',
        image: '/uploads/categories/fondant-tools.jpg',
        ordering: 4,
        is_active: true
      },
      {
        name: 'Piping Bags & Tips',
        slug: 'piping-bags-tips',
        description: 'Essential piping bags and tips for beautiful designs',
        image: '/uploads/categories/piping-tools.jpg',
        ordering: 5,
        is_active: true
      },
      {
        name: 'Edible Decorations',
        slug: 'edible-decorations',
        description: 'Edible flowers, pearls, and decorative elements',
        image: '/uploads/categories/edible-decorations.jpg',
        ordering: 6,
        is_active: true
      }
    ]);
    console.log('✓ Categories seeded');

    // Seed Products
    const productRepo = AppDataSource.getRepository(Product);
    const products = await productRepo.save([
      // Cake Beads & Sprinkles
      {
        name: 'Rainbow Confetti Sprinkles',
        slug: 'rainbow-confetti-sprinkles',
        description: 'Colorful rainbow confetti sprinkles perfect for adding a fun pop of color to any cake or dessert. Made with high-quality ingredients.',
        short_description: 'Colorful rainbow confetti sprinkles',
        price: 8.95,
        sale_price: 6.95,
        discount_percentage: 22.35,
        featured_image: '/uploads/products/rainbow-sprinkles.jpg',
        images: ['/uploads/products/rainbow-sprinkles.jpg'],
        stock_quantity: 50,
        stock_status: 'in_stock',
        tags: ['sprinkles', 'rainbow', 'confetti'],
        meta_keywords: ['cake sprinkles', 'rainbow sprinkles', 'confetti'],
        is_featured: true,
        is_active: true,
        category_id: categories[0].id
      },
      {
        name: 'Gold Sugar Beads',
        slug: 'gold-sugar-beads',
        description: 'Elegant gold sugar beads that add a touch of luxury to your cakes. Perfect for weddings, anniversaries, and special occasions.',
        short_description: 'Elegant gold sugar beads',
        price: 12.50,
        featured_image: '/uploads/products/gold-beads.jpg',
        images: ['/uploads/products/gold-beads.jpg'],
        stock_quantity: 35,
        stock_status: 'in_stock',
        tags: ['beads', 'gold', 'luxury'],
        meta_keywords: ['gold beads', 'sugar beads', 'wedding cake decoration'],
        is_featured: true,
        is_active: true,
        category_id: categories[0].id
      },
      {
        name: 'Pink Shimmer Sprinkles',
        slug: 'pink-shimmer-sprinkles',
        description: 'Beautiful pink shimmer sprinkles with a subtle sparkle effect. Ideal for birthday cakes, cupcakes, and desserts.',
        short_description: 'Pink shimmer sprinkles with sparkle',
        price: 9.95,
        sale_price: 7.95,
        discount_percentage: 20.10,
        featured_image: '/uploads/products/pink-sprinkles.jpg',
        images: ['/uploads/products/pink-sprinkles.jpg'],
        stock_quantity: 45,
        stock_status: 'in_stock',
        tags: ['sprinkles', 'pink', 'shimmer'],
        meta_keywords: ['pink sprinkles', 'shimmer sprinkles', 'birthday cake'],
        is_featured: false,
        is_active: true,
        category_id: categories[0].id
      },
      // Cake Toppers
      {
        name: 'Happy Birthday Acrylic Topper',
        slug: 'happy-birthday-acrylic-topper',
        description: 'Modern acrylic cake topper with "Happy Birthday" text. Available in gold, silver, and rose gold finishes.',
        short_description: 'Modern acrylic birthday topper',
        price: 15.99,
        sale_price: 12.99,
        discount_percentage: 18.76,
        featured_image: '/uploads/products/birthday-topper.jpg',
        images: ['/uploads/products/birthday-topper.jpg'],
        stock_quantity: 30,
        stock_status: 'in_stock',
        tags: ['topper', 'birthday', 'acrylic'],
        meta_keywords: ['birthday topper', 'acrylic topper', 'cake decoration'],
        is_featured: true,
        is_active: true,
        category_id: categories[1].id
      },
      {
        name: 'Wedding Love Birds Topper',
        slug: 'wedding-love-birds-topper',
        description: 'Elegant love birds cake topper perfect for weddings and anniversaries. Made from premium wood with intricate details.',
        short_description: 'Elegant wedding birds topper',
        price: 24.99,
        featured_image: '/uploads/products/wedding-topper.jpg',
        images: ['/uploads/products/wedding-topper.jpg'],
        stock_quantity: 20,
        stock_status: 'in_stock',
        tags: ['topper', 'wedding', 'love'],
        meta_keywords: ['wedding topper', 'love birds', 'wedding cake'],
        is_featured: true,
        is_active: true,
        category_id: categories[1].id
      },
      {
        name: 'Number Cake Topper Set',
        slug: 'number-cake-topper-set',
        description: 'Customizable number cake toppers 0-9. Choose your numbers to create the perfect age display for any celebration.',
        short_description: 'Customizable number toppers',
        price: 11.99,
        featured_image: '/uploads/products/number-topper.jpg',
        images: ['/uploads/products/number-topper.jpg'],
        stock_quantity: 40,
        stock_status: 'in_stock',
        tags: ['topper', 'numbers', 'birthday'],
        meta_keywords: ['number topper', 'age topper', 'birthday numbers'],
        is_featured: false,
        is_active: true,
        category_id: categories[1].id
      },
      // Candles & Sparklers
      {
        name: 'Gold Birthday Candles - 24 Pack',
        slug: 'gold-birthday-candles-24-pack',
        description: 'Premium gold birthday candles in a convenient 24-pack. Long-lasting burn time and elegant metallic finish.',
        short_description: 'Premium gold birthday candles',
        price: 6.99,
        featured_image: '/uploads/products/gold-candles.jpg',
        images: ['/uploads/products/gold-candles.jpg'],
        stock_quantity: 60,
        stock_status: 'in_stock',
        tags: ['candles', 'gold', 'birthday'],
        meta_keywords: ['birthday candles', 'gold candles', 'cake candles'],
        is_featured: false,
        is_active: true,
        category_id: categories[2].id
      },
      {
        name: 'Indoor Sparklers - Safe for Cakes',
        slug: 'indoor-sparklers-safe-cakes',
        description: 'Safe indoor sparklers designed specifically for cakes. Creates a magical effect without smoke or mess.',
        short_description: 'Safe indoor cake sparklers',
        price: 14.99,
        sale_price: 11.99,
        discount_percentage: 20.01,
        featured_image: '/uploads/products/sparklers.jpg',
        images: ['/uploads/products/sparklers.jpg'],
        stock_quantity: 25,
        stock_status: 'in_stock',
        tags: ['sparklers', 'candles', 'celebration'],
        meta_keywords: ['cake sparklers', 'indoor sparklers', 'birthday sparklers'],
        is_featured: true,
        is_active: true,
        category_id: categories[2].id
      },
      // Fondant Tools
      {
        name: 'Professional Fondant Tool Set - 12 Pieces',
        slug: 'professional-fondant-tool-set-12-pieces',
        description: 'Complete 12-piece professional fondant tool set. Includes smoothers, cutters, embossers, and modeling tools.',
        short_description: '12-piece professional tool set',
        price: 34.99,
        sale_price: 27.99,
        discount_percentage: 20.01,
        featured_image: '/uploads/products/fondant-set.jpg',
        images: ['/uploads/products/fondant-set.jpg'],
        stock_quantity: 15,
        stock_status: 'in_stock',
        tags: ['fondant', 'tools', 'professional'],
        meta_keywords: ['fondant tools', 'cake decorating tools', 'professional tools'],
        is_featured: true,
        is_active: true,
        category_id: categories[3].id
      },
      {
        name: 'Silicone Fondant Rolling Mat',
        slug: 'silicone-fondant-rolling-mat',
        description: 'Non-stick silicone mat with measurements for perfect fondant rolling. Easy to clean and store.',
        short_description: 'Non-stick fondant rolling mat',
        price: 18.99,
        featured_image: '/uploads/products/rolling-mat.jpg',
        images: ['/uploads/products/rolling-mat.jpg'],
        stock_quantity: 22,
        stock_status: 'in_stock',
        tags: ['fondant', 'mat', 'silicone'],
        meta_keywords: ['fondant mat', 'rolling mat', 'silicone mat'],
        is_featured: false,
        is_active: true,
        category_id: categories[3].id
      },
      // Piping Bags & Tips
      {
        name: 'Disposable Piping Bags - 100 Pack',
        slug: 'disposable-piping-bags-100-pack',
        description: 'Heavy-duty disposable piping bags, 100-pack. Strong, flexible, and perfect for all types of frosting and icing.',
        short_description: '100 disposable piping bags',
        price: 12.99,
        featured_image: '/uploads/products/piping-bags.jpg',
        images: ['/uploads/products/piping-bags.jpg'],
        stock_quantity: 50,
        stock_status: 'in_stock',
        tags: ['piping', 'bags', 'disposable'],
        meta_keywords: ['piping bags', 'disposable bags', 'icing bags'],
        is_featured: false,
        is_active: true,
        category_id: categories[4].id
      },
      {
        name: 'Russian Piping Tips Set - 24 Designs',
        slug: 'russian-piping-tips-set-24-designs',
        description: 'Amazing Russian piping tips set with 24 unique flower designs. Create stunning floral decorations instantly.',
        short_description: '24 Russian flower piping tips',
        price: 29.99,
        sale_price: 24.99,
        discount_percentage: 16.67,
        featured_image: '/uploads/products/russian-tips.jpg',
        images: ['/uploads/products/russian-tips.jpg'],
        stock_quantity: 18,
        stock_status: 'in_stock',
        tags: ['piping', 'tips', 'russian', 'flowers'],
        meta_keywords: ['russian tips', 'piping tips', 'flower tips'],
        is_featured: true,
        is_active: true,
        category_id: categories[4].id
      },
      // Edible Decorations
      {
        name: 'Edible Rose Petals - Mixed Colors',
        slug: 'edible-rose-petals-mixed-colors',
        description: 'Beautiful edible rose petals in mixed colors. Perfect for romantic cakes and elegant desserts.',
        short_description: 'Mixed color edible rose petals',
        price: 16.99,
        featured_image: '/uploads/products/rose-petals.jpg',
        images: ['/uploads/products/rose-petals.jpg'],
        stock_quantity: 28,
        stock_status: 'in_stock',
        tags: ['edible', 'flowers', 'roses'],
        meta_keywords: ['edible flowers', 'rose petals', 'cake decoration'],
        is_featured: false,
        is_active: true,
        category_id: categories[5].id
      },
      {
        name: 'Edible Pearl Beads - White & Gold',
        slug: 'edible-pearl-beads-white-gold',
        description: 'Luxurious edible pearl beads in white and gold. Add elegance and sophistication to any cake design.',
        short_description: 'White & gold edible pearls',
        price: 13.99,
        sale_price: 10.99,
        discount_percentage: 21.44,
        featured_image: '/uploads/products/edible-pearls.jpg',
        images: ['/uploads/products/edible-pearls.jpg'],
        stock_quantity: 32,
        stock_status: 'in_stock',
        tags: ['edible', 'pearls', 'luxury'],
        meta_keywords: ['edible pearls', 'pearl beads', 'cake pearls'],
        is_featured: true,
        is_active: true,
        category_id: categories[5].id
      },
      {
        name: 'Edible Gold Leaf Sheets',
        slug: 'edible-gold-leaf-sheets',
        description: '24K edible gold leaf sheets for luxurious cake decoration. Food-safe and creates stunning metallic effects.',
        short_description: '24K edible gold leaf',
        price: 19.99,
        featured_image: '/uploads/products/gold-leaf.jpg',
        images: ['/uploads/products/gold-leaf.jpg'],
        stock_quantity: 12,
        stock_status: 'in_stock',
        tags: ['edible', 'gold', 'luxury', 'leaf'],
        meta_keywords: ['gold leaf', 'edible gold', 'luxury decoration'],
        is_featured: false,
        is_active: true,
        category_id: categories[5].id
      }
    ]);
    console.log('✓ Products seeded');

    // Seed Hero Sliders
    const heroSliderRepo = AppDataSource.getRepository(HeroSlider);
    await heroSliderRepo.save([
      {
        image: '/uploads/hero/hero1.jpg',
        heading: 'Welcome to DecoraBake',
        description: 'Your one-stop shop for premium cake decorating supplies in Canberra',
        button_text: 'Shop Now',
        button_url: '/products',
        enabled: true,
        ordering: 1
      },
      {
        image: '/uploads/hero/hero2.jpg',
        heading: 'New Arrivals',
        description: 'Discover our latest collection of cake decoration products',
        button_text: 'View Collection',
        button_url: '/products',
        enabled: true,
        ordering: 2
      },
      {
        image: '/uploads/hero/hero3.jpg',
        heading: 'Professional Tools',
        description: 'High-quality tools for professional bakers and home enthusiasts',
        button_text: 'Explore Tools',
        button_url: '/categories/fondant-tools',
        enabled: true,
        ordering: 3
      }
    ]);
    console.log('✓ Hero sliders seeded');

    // Seed Trust Features
    const trustFeatureRepo = AppDataSource.getRepository(TrustFeature);
    await trustFeatureRepo.save([
      {
        icon: 'truck',
        title: 'Fast Shipping',
        description: 'Quick delivery across Australia',
        ordering: 1,
        enabled: true
      },
      {
        icon: 'shield',
        title: 'Secure Payments',
        description: '100% secure payment processing',
        ordering: 2,
        enabled: true
      },
      {
        icon: 'refresh',
        title: 'Easy Returns',
        description: '30-day hassle-free returns',
        ordering: 3,
        enabled: true
      },
      {
        icon: 'star',
        title: 'Quality Products',
        description: 'Premium cake decorating supplies',
        ordering: 4,
        enabled: true
      }
    ]);
    console.log('✓ Trust features seeded');

    // Seed Testimonials
    const testimonialRepo = AppDataSource.getRepository(Testimonial);
    await testimonialRepo.save([
      {
        customer_name: 'Sarah Mitchell',
        rating: 5,
        review: 'Absolutely love DecoraBake! The quality of their products is outstanding. My cakes have never looked better!',
        image: '/uploads/testimonials/customer1.jpg',
        ordering: 1,
        enabled: true
      },
      {
        customer_name: 'Emma Thompson',
        rating: 5,
        review: 'Fast shipping and excellent customer service. The Russian piping tips are a game-changer for my bakery!',
        image: '/uploads/testimonials/customer2.jpg',
        ordering: 2,
        enabled: true
      },
      {
        customer_name: 'Jessica Chen',
        rating: 5,
        review: 'Best place in Canberra for cake decorating supplies. Great variety and competitive prices!',
        image: '/uploads/testimonials/customer3.jpg',
        ordering: 3,
        enabled: true
      },
      {
        customer_name: 'Michael Roberts',
        rating: 4,
        review: 'Fantastic selection of fondant tools. Professional quality at reasonable prices. Highly recommended!',
        image: '/uploads/testimonials/customer4.jpg',
        ordering: 4,
        enabled: true
      },
      {
        customer_name: 'Olivia Williams',
        rating: 5,
        review: 'I order all my cake supplies from DecoraBake. Never disappointed with the quality and service!',
        image: '/uploads/testimonials/customer5.jpg',
        ordering: 5,
        enabled: true
      }
    ]);
    console.log('✓ Testimonials seeded');

    // Seed Promo Section
    const promoSectionRepo = AppDataSource.getRepository(PromoSection);
    await promoSectionRepo.save({
      background_image: '/uploads/promo/promo-banner.jpg',
      heading: 'Special Offer - 20% Off',
      text: 'Get 20% off on selected cake decorating tools. Limited time offer!',
      button_text: 'Shop Sale',
      button_url: '/products',
      enabled: true
    });
    console.log('✓ Promo section seeded');

    // Seed Menu Items
    const menuItemRepo = AppDataSource.getRepository(MenuItem);
    await menuItemRepo.save([
      {
        label: 'Home',
        url: '/',
        ordering: 1,
        enabled: true
      },
      {
        label: 'Products',
        url: '/products',
        ordering: 2,
        enabled: true
      },
      {
        label: 'Categories',
        url: '/categories',
        ordering: 3,
        enabled: true
      },
      {
        label: 'About',
        url: '/about',
        ordering: 4,
        enabled: true
      },
      {
        label: 'Contact',
        url: '/contact',
        ordering: 5,
        enabled: true
      }
    ]);
    console.log('✓ Menu items seeded');

    // Seed Settings
    const settingsRepo = AppDataSource.getRepository(Settings);
    await settingsRepo.save([
      {
        key: 'store_name',
        value: 'DecoraBake',
        category: 'general'
      },
      {
        key: 'store_email',
        value: 'info@decorabake.com.au',
        category: 'general'
      },
      {
        key: 'store_phone',
        value: '+61 2 1234 5678',
        category: 'general'
      },
      {
        key: 'store_address',
        value: 'Canberra, ACT, Australia',
        category: 'general'
      },
      {
        key: 'gemini_api_key',
        value: 'AIzaSyBz_7cvqRLN_FRo32tgTyP8ecSsLrxSYNM',
        category: 'ai'
      },
      {
        key: 'payment_gateway',
        value: 'stripe',
        category: 'payment'
      },
      {
        key: 'stripe_public_key',
        value: '',
        category: 'payment'
      },
      {
        key: 'stripe_secret_key',
        value: '',
        category: 'payment'
      }
    ]);
    console.log('✓ Settings seeded');

    console.log('\n✓✓✓ Database seeded successfully! ✓✓✓\n');
    console.log('Admin Login:');
    console.log('  Email: admin@decorabake.com.au');
    console.log('  Password: Admin@123456\n');

    await AppDataSource.destroy();
  } catch (error) {
    console.error('✗ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
