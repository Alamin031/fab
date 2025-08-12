'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, User, Menu, X, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';

export function FabriHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { state } = useCart();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigation = [
    { 
      name: 'Shop', 
      href: '/shop',
      megaMenu: {
        categories: [
          {
            title: 'Men',
            items: [
              { name: 'T-Shirts', href: '/shop?category=men-tshirts' },
              { name: 'Polo Shirts', href: '/shop?category=men-polo' },
              { name: 'Hoodies', href: '/shop?category=men-hoodies' },
              { name: 'Tank Tops', href: '/shop?category=men-tanks' },
            ]
          },
          {
            title: 'Women',
            items: [
              { name: 'T-Shirts', href: '/shop?category=women-tshirts' },
              { name: 'Tops', href: '/shop?category=women-tops' },
              { name: 'Dresses', href: '/shop?category=women-dresses' },
              { name: 'Activewear', href: '/shop?category=women-activewear' },
            ]
          },
          {
            title: 'Kids',
            items: [
              { name: 'Boys', href: '/shop?category=boys' },
              { name: 'Girls', href: '/shop?category=girls' },
              { name: 'Baby', href: '/shop?category=baby' },
              { name: 'Toddler', href: '/shop?category=toddler' },
            ]
          }
        ]
      }
    },
    { name: 'Men', href: '/shop?category=men' },
    { name: 'Women', href: '/shop?category=women' },
    { name: 'Kids', href: '/shop?category=kids' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black text-white text-sm">
        <div className="container py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1">
                📦 Order Bulk / Corporate Sales
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                Store Locations
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span>📞 About Us</span>
              <Link href="/login" className="hover:text-gray-300 transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-foreground">
                🏗️ FABRILIFE
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-primary transition-colors font-medium relative py-2"
                  >
                    {item.name}
                    {item.megaMenu && (
                      <span className="ml-1">▼</span>
                    )}
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
                  </Link>
                  
                  {/* Mega Menu */}
                  {item.megaMenu && (
                    <div className="absolute top-full left-0 w-96 bg-white border border-border shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2">
                      <div className="p-6">
                        <div className="grid grid-cols-3 gap-6">
                          {item.megaMenu.categories.map((category) => (
                            <div key={category.title}>
                              <h3 className="font-semibold text-foreground mb-3">{category.title}</h3>
                              <ul className="space-y-2">
                                {category.items.map((subItem) => (
                                  <li key={subItem.name}>
                                    <Link
                                      href={subItem.href}
                                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                      {subItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search Products by Title or Tags"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <User className="h-4 w-4" />
              </Button>
              
              <Link href="/cart">
                <Button variant="ghost" size="sm" className="relative">
                  <ShoppingBag className="h-4 w-4" />
                  {state.itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                      {state.itemCount}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={toggleMenu}
              >
                {isMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-border bg-white"
            >
              <nav className="container py-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block py-3 text-foreground hover:text-primary transition-colors border-b border-border/50 last:border-b-0"
                    onClick={toggleMenu}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
