'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export function FeaturedCollections() {
  const collections = [
    {
      id: 1,
      title: 'Printed Short Sleeve',
      subtitle: 'Creative Designs',
      image: '/collections/printed-tees.jpg',
      href: '/shop?category=printed-tees',
      gradient: 'from-blue-600/80 to-purple-600/80'
    },
    {
      id: 2,
      title: 'Designer Edition',
      subtitle: 'Premium Quality',
      image: '/collections/designer-edition.jpg',
      href: '/shop?category=designer',
      gradient: 'from-gray-800/80 to-gray-900/80'
    },
    {
      id: 3,
      title: 'Short Sleeve Blanks',
      subtitle: 'Customizable Basics',
      image: '/collections/blanks.jpg',
      href: '/shop?category=blanks',
      gradient: 'from-cyan-500/80 to-blue-500/80'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Link href={collection.href}>
                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-neutral-200">
                  {/* Placeholder background with gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient}`} />
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center text-white text-center p-6">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-bold group-hover:scale-105 transition-transform duration-300">
                        {collection.title}
                      </h3>
                      <p className="text-sm md:text-base opacity-90">
                        {collection.subtitle}
                      </p>
                      <div className="pt-2">
                        <span className="inline-block text-sm font-medium border border-white/50 px-4 py-2 rounded-full group-hover:bg-white group-hover:text-gray-900 transition-all duration-300">
                          Explore Collection
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
