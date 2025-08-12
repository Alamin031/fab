'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Smartphone, Download } from 'lucide-react';

export function CategoryNav() {
  const categories = [
    { name: 'SHOP NOW', href: '/shop', primary: true },
    { name: 'MEN', href: '/shop?category=men' },
    { name: 'WOMEN', href: '/shop?category=women' },
    { name: 'KIDS', href: '/shop?category=kids' },
    { name: 'GET 5% OFF ON APP', href: '#app', special: true },
  ];

  return (
    <section className="py-6 bg-white border-b border-border">
      <div className="container">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {category.special ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">
                    {category.name}
                  </span>
                  <div className="flex gap-2">
                    <a
                      href="https://play.google.com/store"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white px-3 py-1 rounded text-xs flex items-center gap-1 hover:bg-gray-800 transition-colors"
                    >
                      <Download className="h-3 w-3" />
                      Google Play
                    </a>
                    <a
                      href="https://apps.apple.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white px-3 py-1 rounded text-xs flex items-center gap-1 hover:bg-gray-800 transition-colors"
                    >
                      <Download className="h-3 w-3" />
                      App Store
                    </a>
                  </div>
                </div>
              ) : (
                <Button
                  asChild
                  variant={category.primary ? "default" : "ghost"}
                  size="sm"
                  className={category.primary ? "px-8" : ""}
                >
                  <Link href={category.href}>
                    {category.name}
                  </Link>
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
