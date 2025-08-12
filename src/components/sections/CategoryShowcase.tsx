'use client';

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  brand?: string;
}

interface CategoryShowcaseProps {
  title: string;
  subtitle?: string;
  description?: string;
  featuredImage: string;
  products: Product[];
  backgroundColor?: string;
  textColor?: string;
  accent?: string;
}

export function CategoryShowcase({
  title,
  subtitle,
  description,
  featuredImage,
  products,
  backgroundColor = "bg-white",
  textColor = "text-gray-900",
  accent = "text-blue-600"
}: CategoryShowcaseProps) {
  return (
    <section className={`py-16 ${backgroundColor}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Featured Content */}
          <div className="lg:col-span-1">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={featuredImage}
                alt={title}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-4xl font-bold mb-2">{title}</h2>
                {subtitle && (
                  <p className="text-lg opacity-90 mb-2">{subtitle}</p>
                )}
                {description && (
                  <p className="text-sm opacity-80 max-w-xs">{description}</p>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((product, index) => (
                <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden rounded-lg mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.originalPrice && (
                      <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    )}
                  </div>
                  <div className="p-3">
                    {product.brand && (
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        {product.brand}
                      </p>
                    )}
                    <h3 className="font-medium text-sm mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">
                        ৳ {product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ৳ {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
              
              {/* View More Card */}
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 bg-gray-100 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-3 mx-auto group-hover:bg-gray-400 transition-colors">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <p className="font-bold text-gray-700 text-lg">VIEW</p>
                  <p className="font-bold text-gray-700 text-lg">MORE</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
