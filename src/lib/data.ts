import { Product, BlogPost, Category, SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Fabrilife Inspired',
  description: 'Modern fashion and lifestyle brand offering premium quality clothing and accessories.',
  url: 'https://fabrilife-inspired.vercel.app',
  ogImage: '/og-image.jpg',
  navigation: [
    { id: '1', title: 'Home', href: '/' },
    { id: '2', title: 'Shop', href: '/products' },
    { id: '3', title: 'Categories', href: '/categories' },
    { id: '4', title: 'Blog', href: '/blog' },
    { id: '5', title: 'About', href: '/about' },
    { id: '6', title: 'Contact', href: '/contact' },
  ],
  social: {
    twitter: 'https://twitter.com/fabrilife',
    facebook: 'https://facebook.com/fabrilife',
    instagram: 'https://instagram.com/fabrilife',
  },
  contact: {
    email: 'hello@fabrilife.com',
    phone: '+1 (555) 123-4567',
    address: '123 Fashion Street, Style City, SC 12345',
  },
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'T-Shirts',
    slug: 't-shirts',
    description: 'Comfortable and stylish t-shirts for everyday wear',
    image: '/categories/t-shirts.jpg',
    productCount: 24,
  },
  {
    id: '2',
    name: 'Polo Shirts',
    slug: 'polo-shirts',
    description: 'Classic polo shirts for a smart casual look',
    image: '/categories/polo-shirts.jpg',
    productCount: 18,
  },
  {
    id: '3',
    name: 'Hoodies',
    slug: 'hoodies',
    description: 'Warm and cozy hoodies for casual comfort',
    image: '/categories/hoodies.jpg',
    productCount: 12,
  },
  {
    id: '4',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Complete your look with our premium accessories',
    image: '/categories/accessories.jpg',
    productCount: 36,
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Cotton T-Shirt',
    slug: 'premium-cotton-t-shirt',
    description: 'Ultra-soft premium cotton t-shirt with modern fit. Perfect for everyday wear with superior comfort and durability.',
    price: 29.99,
    compareAtPrice: 39.99,
    images: [
      {
        id: '1',
        url: '/products/t-shirt-1.jpg',
        alt: 'Premium Cotton T-Shirt in Navy Blue',
        width: 800,
        height: 1000,
      },
      {
        id: '2',
        url: '/products/t-shirt-1-alt.jpg',
        alt: 'Premium Cotton T-Shirt lifestyle shot',
        width: 800,
        height: 1000,
      },
    ],
    category: 'T-Shirts',
    tags: ['cotton', 'premium', 'casual', 'everyday'],
    inStock: true,
    featured: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Classic Polo Shirt',
    slug: 'classic-polo-shirt',
    description: 'Timeless polo shirt crafted from premium pique cotton. Features a comfortable collar and classic three-button placket.',
    price: 49.99,
    images: [
      {
        id: '3',
        url: '/products/polo-1.jpg',
        alt: 'Classic Polo Shirt in White',
        width: 800,
        height: 1000,
      },
    ],
    category: 'Polo Shirts',
    tags: ['polo', 'classic', 'business-casual', 'cotton'],
    inStock: true,
    featured: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: '3',
    name: 'Cozy Zip Hoodie',
    slug: 'cozy-zip-hoodie',
    description: 'Warm and comfortable zip-up hoodie made from premium fleece. Perfect for layering or wearing on its own.',
    price: 79.99,
    compareAtPrice: 99.99,
    images: [
      {
        id: '4',
        url: '/products/hoodie-1.jpg',
        alt: 'Cozy Zip Hoodie in Charcoal Gray',
        width: 800,
        height: 1000,
      },
    ],
    category: 'Hoodies',
    tags: ['hoodie', 'fleece', 'warm', 'casual'],
    inStock: true,
    featured: false,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-05T10:00:00Z',
  },
  {
    id: '4',
    name: 'Minimalist Watch',
    slug: 'minimalist-watch',
    description: 'Sleek and modern minimalist watch with leather strap. Complements any outfit with its timeless design.',
    price: 149.99,
    images: [
      {
        id: '5',
        url: '/products/watch-1.jpg',
        alt: 'Minimalist Watch with Brown Leather Strap',
        width: 800,
        height: 1000,
      },
    ],
    category: 'Accessories',
    tags: ['watch', 'minimalist', 'leather', 'accessory'],
    inStock: true,
    featured: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Sustainable Fashion: Building a Conscious Wardrobe',
    slug: 'sustainable-fashion-conscious-wardrobe',
    excerpt: 'Discover how to build a sustainable wardrobe that reflects your values while maintaining style and quality.',
    content: `# The Art of Sustainable Fashion

Sustainable fashion is more than just a trend—it's a movement towards more conscious consumption and environmental responsibility...`,
    image: {
      url: '/blog/sustainable-fashion.jpg',
      alt: 'Sustainable fashion concept with eco-friendly materials',
      width: 1200,
      height: 630,
    },
    author: {
      id: '1',
      name: 'Sarah Johnson',
      bio: 'Fashion sustainability expert and style consultant',
      avatar: '/authors/sarah-johnson.jpg',
      social: {
        twitter: 'https://twitter.com/sarahjohnson',
        instagram: 'https://instagram.com/sarahjohnson',
      },
    },
    publishedAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    tags: ['sustainability', 'fashion', 'environment', 'conscious-living'],
    readingTime: 5,
    featured: true,
  },
  {
    id: '2',
    title: 'Color Theory in Fashion: How to Create Perfect Outfits',
    slug: 'color-theory-fashion-perfect-outfits',
    excerpt: 'Learn the fundamentals of color theory and how to apply them to create stunning, harmonious outfits.',
    content: `# Color Theory in Fashion

Understanding color theory is essential for creating outfits that not only look great but also express your personality...`,
    image: {
      url: '/blog/color-theory.jpg',
      alt: 'Color wheel and fashion accessories demonstrating color theory',
      width: 1200,
      height: 630,
    },
    author: {
      id: '2',
      name: 'Marcus Chen',
      bio: 'Fashion stylist and color consultant',
      avatar: '/authors/marcus-chen.jpg',
      social: {
        instagram: 'https://instagram.com/marcuschen',
        linkedin: 'https://linkedin.com/in/marcuschen',
      },
    },
    publishedAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['color-theory', 'styling', 'fashion-tips', 'outfits'],
    readingTime: 4,
    featured: false,
  },
  {
    id: '3',
    title: 'The Evolution of Streetwear: From Subculture to Mainstream',
    slug: 'evolution-streetwear-subculture-mainstream',
    excerpt: 'Explore the fascinating journey of streetwear from its underground roots to becoming a dominant force in fashion.',
    content: `# The Evolution of Streetwear

Streetwear has transformed from a niche subculture expression to one of the most influential movements in contemporary fashion...`,
    image: {
      url: '/blog/streetwear-evolution.jpg',
      alt: 'Evolution of streetwear fashion over the decades',
      width: 1200,
      height: 630,
    },
    author: {
      id: '1',
      name: 'Sarah Johnson',
      bio: 'Fashion sustainability expert and style consultant',
      avatar: '/authors/sarah-johnson.jpg',
      social: {
        twitter: 'https://twitter.com/sarahjohnson',
        instagram: 'https://instagram.com/sarahjohnson',
      },
    },
    publishedAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
    tags: ['streetwear', 'fashion-history', 'culture', 'trends'],
    readingTime: 6,
    featured: true,
  },
];

export const featuredProducts = products.filter(product => product.featured);
export const featuredBlogPosts = blogPosts.filter(post => post.featured);
