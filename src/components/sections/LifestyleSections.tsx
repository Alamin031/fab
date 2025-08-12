'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function LifestyleSections() {
  const sections = [
    {
      id: 1,
      title: 'POLO',
      subtitle: 'GOLF SHOP',
      description: 'Premium polo collection for the modern golfer',
      href: '/shop?category=polo',
      gradient: 'from-teal-400/90 to-cyan-500/90'
    },
    {
      id: 2,
      title: 'PREMIUM',
      subtitle: 'COLLECTION',
      description: 'Luxury items for the discerning customer',
      href: '/shop?category=premium',
      gradient: 'from-amber-500/90 to-orange-500/90'
    },
    {
      id: 3,
      title: "WOMEN'S",
      subtitle: 'FASHION',
      description: 'Elegant and contemporary designs for women',
      href: '/shop?category=women',
      gradient: 'from-purple-500/90 to-pink-500/90'
    }
  ];

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Link href={section.href}>
                <div className="relative h-64 rounded-xl overflow-hidden bg-neutral-200">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient}`} />
                  
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 right-4 w-16 h-16 border border-white rounded-full" />
                    <div className="absolute bottom-6 left-6 w-12 h-12 border border-white rounded-full" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-white/50 rounded-full" />
                  </div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-center items-start p-8 text-white">
                    <div className="space-y-2">
                      <h3 className="text-2xl md:text-3xl font-bold tracking-wide group-hover:scale-105 transition-transform duration-300">
                        {section.title}
                      </h3>
                      <p className="text-lg font-light opacity-90">
                        {section.subtitle}
                      </p>
                      <p className="text-sm opacity-75 max-w-48">
                        {section.description}
                      </p>
                      <div className="pt-4">
                        <span className="inline-flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">
                          Shop Now →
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
