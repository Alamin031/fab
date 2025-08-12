'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ProductCard } from '@/components/common/ProductCard';
import { Button } from '@/components/ui/Button';
import { products } from '@/lib/data';

export function FeaturedProductShowcase() {
  // Get polo shirts for men's section
  const menPoloProducts = products
    .filter(product => product.category.toLowerCase().includes('polo') || product.tags.includes('polo'))
    .slice(0, 8);

  // Get women's products
  const womenProducts = products
    .filter(product => product.category.toLowerCase().includes('womens') || product.tags.includes('womens'))
    .slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Fabrilife</h2>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Because comfort and confidence go hand in hand.
              </h3>
              <p className="text-sm text-gray-600 max-w-md">
                We focus on carefully selecting the best clothing that is comfortable, looks great, and makes you confident. Apart from the fabric, design and fit, we go through strict quality control parameters to give you what you truly deserve. The power of a good outfit is how it can influence your perception of yourself.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="w-32 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-gray-600 text-xs">Fabric Pattern</span>
              </div>
            </div>
          </div>
        </div>

        {/* Men's Polo Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-80">
            {/* Featured Image */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 relative bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200/50 to-orange-200/50" />
              <div className="relative h-full flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-amber-800 rounded-full mb-4 mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">👔</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Designer Polo</h3>
                  <p className="text-gray-600 text-sm">Premium Collection</p>
                  <div className="absolute bottom-4 left-4">
                    <Link href="/shop?category=polo" className="text-white bg-black/70 px-3 py-1 rounded text-sm hover:bg-black/80 transition-colors">
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Product Grid */}
            <div className="lg:col-span-3">
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 h-full"
              >
                {menPoloProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    variants={itemVariants}
                    className="h-full"
                  >
                    <div className="h-full transform scale-90">
                      <ProductCard product={product} />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Women's Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-80">
            {/* Featured Image */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 relative bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200/50 to-purple-200/50" />
              <div className="relative h-full flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-pink-800 rounded-full mb-4 mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">👗</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Kurti, Tunic & Tops</h3>
                  <p className="text-gray-600 text-sm">Elegant Collection</p>
                  <div className="absolute bottom-4 left-4">
                    <Link href="/shop?category=womens" className="text-white bg-black/70 px-3 py-1 rounded text-sm hover:bg-black/80 transition-colors">
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Product Grid */}
            <div className="lg:col-span-3 relative">
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 h-full"
              >
                {womenProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    variants={itemVariants}
                    className="h-full"
                  >
                    <div className="h-full transform scale-90">
                      <ProductCard product={product} />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* View More Button */}
              <div className="absolute bottom-4 right-4">
                <Button asChild variant="outline" className="bg-gray-800 text-white border-gray-800 hover:bg-gray-700">
                  <Link href="/shop?category=womens">
                    VIEW MORE
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
