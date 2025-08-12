'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white relative overflow-hidden"
    >
      <div className="container py-3">
        <div className="flex items-center justify-between">
          <div className="flex-1 text-center">
            <p className="text-sm font-medium">
              Event T-shirt+ T-shirt/Clothing with your brand logo or design? We are delivering worldwide at unbeatable prices. 
              <span className="font-bold ml-2 cursor-pointer hover:underline">
                Click here 👆
              </span>
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="ml-4 p-1 hover:bg-white/20 rounded transition-colors"
            aria-label="Close banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-32 h-32 border border-white rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-24 h-24 border border-white rounded-full" />
      </div>
    </motion.div>
  );
}
