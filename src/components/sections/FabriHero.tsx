'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Smartphone, Download } from 'lucide-react';

export function FabriHero() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden bg-gradient-to-r from-neutral-100 to-neutral-200">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${process.env.NEXT_PUBLIC_HERO_IMAGE || 'https://cdn.builder.io/api/v1/image/assets%2Fa8c4b0b712b54a98884d3224ab3e9ed7%2F6cfcb277b90b43ada8ea2383b635ef1b?format=webp&width=800'}')`
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white space-y-6"
            >
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
                  FAS
                  <span className="block text-4xl md:text-6xl font-light italic">HION</span>
                </h1>
                <div className="text-lg md:text-xl space-y-2">
                  <p className="font-light">DESIGN</p>
                  <p className="font-light">PREMIUM QUALITY</p>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Elegance Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:flex items-center justify-end"
            >
              <div className="text-white text-right">
                <h2 className="text-4xl md:text-5xl font-light italic">Elegance</h2>
                <div className="w-32 h-px bg-white/50 ml-auto mt-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Circle */}
      <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/30 rounded-full hidden lg:block">
        <div className="w-full h-full border border-white/20 rounded-full m-2">
          <div className="w-full h-full border border-white/10 rounded-full m-2" />
        </div>
      </div>
    </section>
  );
}
