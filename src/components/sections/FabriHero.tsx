/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Smartphone, Download } from "lucide-react";

export function FabriHero() {
  return (
    <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden bg-gray-100">
      {/* Background Image */}
      <img
        src="/homeimg.jpg"
        alt="Fashion Hero"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center w-full px-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <Button
            asChild
            size="lg"
            className="bg-white text-black font-semibold shadow-md"
          >
            <Link href="/shop">SHOP NOW</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-black text-white font-semibold shadow-md flex items-center gap-2"
          >
            <Link href="#">
              <Smartphone className="w-5 h-5" />
              Get App
            </Link>
          </Button>
        </div>
        <div className="flex gap-4 justify-center">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img
              src="/google-play-badge.png"
              alt="Get it on Google Play"
              className="h-12"
            />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img
              src="/app-store-badge.png"
              alt="Download on the App Store"
              className="h-12"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
