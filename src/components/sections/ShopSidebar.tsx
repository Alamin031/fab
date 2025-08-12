'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ShopSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  clearFilters: () => void;
}

const categories = [
  { name: 'New Arrival', count: 24, color: 'text-blue-600' },
  { name: 'Mega Deal', count: 43, color: 'text-red-600' },
  { name: 'Top Selling', count: 224, color: 'text-green-600' },
  { name: 'Free Delivery', count: 683, color: 'text-purple-600' },
  { name: 'Mens', count: 1014, items: [
    { name: 'Half Sleeve T-Shirt', count: 254 },
    { name: 'Blank', count: 92 },
    { name: 'Cut & Stitch', count: 49 },
    { name: 'Cut & Stitch (Designer Edition)', count: 9 },
    { name: 'Drop Shoulder T-Shirt', count: 9 },
    { name: 'Printed', count: 137 },
    { name: 'Raglan', count: 23 },
    { name: 'Sports', count: 43 },
  ]},
  { name: 'Full Sleeve T-Shirt', count: 68, items: [
    { name: 'Blank', count: 54 },
    { name: 'Cut & Stitch', count: 9 },
    { name: 'Printed', count: 5 },
    { name: 'Raglan', count: 23 },
  ]},
  { name: 'Maggie', count: 4 },
  { name: 'Shirt', count: 54, items: [
    { name: 'Formal Shirt', count: 40 },
    { name: 'Printed Shirt', count: 14 },
  ]},
  { name: 'Polo T-Shirt', count: 173, items: [
    { name: 'Classic', count: 42 },
    { name: 'Cut & Stitch', count: 53 },
    { name: 'Printed', count: 59 },
  ]},
];

export function ShopSidebar({ selectedCategory, setSelectedCategory, searchQuery, clearFilters }: ShopSidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-border h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-lg">Categories</h2>
        {(selectedCategory || searchQuery) && (
          <div className="mt-2 flex items-center gap-2">
            {selectedCategory && (
              <Badge variant="secondary" className="text-xs">
                {selectedCategory}
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="secondary" className="text-xs">
                Search: {searchQuery}
              </Badge>
            )}
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Categories */}
      <div className="p-4 space-y-1 max-h-[calc(100vh-200px)] overflow-y-auto">
        {categories.map((category) => (
          <div key={category.name}>
            <button
              onClick={() => setSelectedCategory(category.name === selectedCategory ? '' : category.name)}
              className={cn(
                "flex items-center justify-between w-full text-left px-3 py-2 rounded-lg text-sm transition-colors hover:bg-gray-50",
                selectedCategory === category.name ? "bg-blue-50 text-blue-700" : "text-gray-700",
                category.color
              )}
            >
              <span className="flex items-center gap-2">
                {category.items && (
                  <span className={cn(
                    "transition-transform text-xs",
                    selectedCategory === category.name ? "rotate-90" : ""
                  )}>
                    ▶
                  </span>
                )}
                {category.name}
              </span>
              <span className="text-xs text-gray-500">
                {category.count}
              </span>
            </button>
            
            {/* Sub-categories */}
            {category.items && selectedCategory === category.name && (
              <div className="ml-6 mt-1 space-y-1">
                {category.items.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setSelectedCategory(item.name)}
                    className="flex items-center justify-between w-full text-left px-3 py-1 rounded text-xs text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                  >
                    <span>{item.name}</span>
                    <span className="text-gray-400">{item.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
