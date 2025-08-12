'use client';

import { CategoryShowcase } from "./CategoryShowcase";

const panjabiProducts = [
  {
    id: "p1",
    name: "Premium Cotton Punjabi",
    price: 2440,
    originalPrice: 3050,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p2", 
    name: "Designer Kurta",
    price: 2440,
    originalPrice: 3050,
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f8052?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p3",
    name: "Traditional Punjabi",
    price: 1950,
    originalPrice: 2440,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p4",
    name: "Festive Kurta",
    price: 2155,
    originalPrice: 2690,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p5",
    name: "Casual Punjabi",
    price: 1950,
    originalPrice: 2440,
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p6",
    name: "Embroidered Kurta",
    price: 2250,
    originalPrice: 2810,
    image: "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=300&h=300&fit=crop",
    brand: "PANJABI"
  },
  {
    id: "p7",
    name: "Classic Punjabi",
    price: 1750,
    originalPrice: 2190,
    image: "https://images.unsplash.com/photo-1594938270451-c2a8b43f4481?w=300&h=300&fit=crop",
    brand: "PANJABI"
  }
];

const denimProducts = [
  {
    id: "d1",
    name: "Cargo Denim Jeans",
    price: 1695,
    originalPrice: 2120,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d2",
    name: "Slim Fit Jeans",
    price: 1560,
    originalPrice: 1950,
    image: "https://images.unsplash.com/photo-1552902019-ebcb4c197b4b?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d3",
    name: "Regular Fit Denim",
    price: 2190,
    originalPrice: 2740,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d4",
    name: "Stretch Jeans",
    price: 1690,
    originalPrice: 2110,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d5",
    name: "Classic Blue Jeans",
    price: 2190,
    originalPrice: 2740,
    image: "https://images.unsplash.com/photo-1563690350-1ad9aaeb8fa5?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d6",
    name: "Dark Wash Denim",
    price: 1690,
    originalPrice: 2110,
    image: "https://images.unsplash.com/photo-1580652687636-4c0340fa3ba5?w=300&h=300&fit=crop",
    brand: "DENIM"
  },
  {
    id: "d7",
    name: "Relaxed Fit Jeans",
    price: 1690,
    originalPrice: 2110,
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=300&h=300&fit=crop",
    brand: "DENIM"
  }
];

const kidsProducts = [
  {
    id: "k1",
    name: "Kids Printed Polo",
    price: 435,
    originalPrice: 545,
    image: "https://images.unsplash.com/photo-1564557287817-3785e38ec1f4?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k2",
    name: "Kids Designer Shirt",
    price: 690,
    originalPrice: 860,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k3",
    name: "Kids Casual Tee",
    price: 645,
    originalPrice: 805,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k4",
    name: "Kids Sports Tee",
    price: 470,
    originalPrice: 590,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k5",
    name: "Kids Polo Shirt",
    price: 470,
    originalPrice: 590,
    image: "https://images.unsplash.com/photo-1503944168540-7a0d28b77bb0?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k6",
    name: "Kids Printed Tee",
    price: 470,
    originalPrice: 590,
    image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=300&h=300&fit=crop",
    brand: "KIDS"
  },
  {
    id: "k7",
    name: "Kids Graphic Tee",
    price: 690,
    originalPrice: 860,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    brand: "KIDS"
  }
];

const womensProducts = [
  {
    id: "w1",
    name: "Designer Top",
    price: 670,
    originalPrice: 840,
    image: "https://images.unsplash.com/photo-1564557287817-3785e38ec1f4?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w2",
    name: "Casual T-Shirt",
    price: 670,
    originalPrice: 840,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w3",
    name: "Printed Tee",
    price: 670,
    originalPrice: 840,
    image: "https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w4",
    name: "Trendy Top",
    price: 670,
    originalPrice: 840,
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w5",
    name: "Designer Blouse",
    price: 650,
    originalPrice: 810,
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w6",
    name: "Fashion Top",
    price: 750,
    originalPrice: 940,
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f8052?w=300&h=300&fit=crop",
    brand: "WOMENS"
  },
  {
    id: "w7",
    name: "Casual Wear",
    price: 695,
    originalPrice: 870,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    brand: "WOMENS"
  }
];

const sportsProducts = [
  {
    id: "s1",
    name: "Sports T-Shirt",
    price: 570,
    originalPrice: 710,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s2",
    name: "Athletic Tee",
    price: 590,
    originalPrice: 740,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s3",
    name: "Performance Shirt",
    price: 570,
    originalPrice: 710,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s4",
    name: "Training Top",
    price: 570,
    originalPrice: 710,
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s5",
    name: "Gym T-Shirt",
    price: 570,
    originalPrice: 710,
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s6",
    name: "Athletic Wear",
    price: 595,
    originalPrice: 745,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop",
    brand: "SPORTS"
  },
  {
    id: "s7",
    name: "Sport Shirt",
    price: 570,
    originalPrice: 710,
    image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=300&h=300&fit=crop",
    brand: "SPORTS"
  }
];

const maskProducts = [
  {
    id: "m1",
    name: "Face Mask Red",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m2",
    name: "Face Mask Blue",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m3",
    name: "Face Mask Black",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1591159042830-c4b98e2d3b27?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m4",
    name: "Face Mask Pink",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m5",
    name: "Face Mask Purple",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m6",
    name: "Face Mask Navy",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  },
  {
    id: "m7",
    name: "Face Mask Grey",
    price: 195,
    originalPrice: 245,
    image: "https://images.unsplash.com/photo-1591159042830-c4b98e2d3b27?w=300&h=300&fit=crop",
    brand: "INTERTEK"
  }
];

const sockProducts = [
  {
    id: "so1",
    name: "Premium Socks White",
    price: 190,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so2",
    name: "Premium Socks Black",
    price: 190,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1556096252-7aaf4b5b3cae?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so3",
    name: "Premium Socks Grey",
    price: 190,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1586350977806-ae3b0e5d4305?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so4",
    name: "Premium Socks Navy",
    price: 190,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so5",
    name: "Premium Socks Brown",
    price: 190,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1556096252-7aaf4b5b3cae?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so6",
    name: "Premium Socks Red",
    price: 160,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1586350977806-ae3b0e5d4305?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  },
  {
    id: "so7",
    name: "Premium Socks Multi",
    price: 160,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop",
    brand: "ANTI-BACTERIAL"
  }
];

export function CategorySections() {
  return (
    <div className="space-y-0">
      {/* Panjabi Section */}
      <CategoryShowcase
        title="PANJABI"
        subtitle="FOR MEN"
        description="Traditional wear with modern comfort and premium quality materials"
        featuredImage="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop"
        products={panjabiProducts}
        backgroundColor="bg-amber-50"
        textColor="text-amber-900"
        accent="text-amber-600"
      />

      {/* Denim Section */}
      <CategoryShowcase
        title="Cargo DENIM"
        subtitle="Denim Jeans"
        description="Premium denim collection with comfort fit and durable construction"
        featuredImage="https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop"
        products={denimProducts}
        backgroundColor="bg-blue-50"
        textColor="text-blue-900"
        accent="text-blue-600"
      />

      {/* Kids Section */}
      <CategoryShowcase
        title="Little ones tees"
        subtitle="Kids Collection"
        description="Comfortable and colorful clothing designed for active children"
        featuredImage="https://images.unsplash.com/photo-1564557287817-3785e38ec1f4?w=500&h=600&fit=crop"
        products={kidsProducts}
        backgroundColor="bg-yellow-50"
        textColor="text-yellow-900"
        accent="text-yellow-600"
      />

      {/* Womens Section */}
      <CategoryShowcase
        title="Womens Designer T-shirts"
        subtitle="Fashion Forward"
        description="Trendy and comfortable designer wear for modern women"
        featuredImage="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=600&fit=crop"
        products={womensProducts}
        backgroundColor="bg-pink-50"
        textColor="text-pink-900"
        accent="text-pink-600"
      />

      {/* Sports Section */}
      <CategoryShowcase
        title="Sports T-shirt"
        subtitle="Athletic Wear"
        description="High-performance athletic wear for sports and fitness activities"
        featuredImage="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500&h=600&fit=crop"
        products={sportsProducts}
        backgroundColor="bg-red-50"
        textColor="text-red-900"
        accent="text-red-600"
      />

      {/* Face Masks Section */}
      <CategoryShowcase
        title="Certified Face Masks"
        subtitle="UK STANDARD"
        description="Certified UV layers mask with premium quality and comfort"
        featuredImage="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&h=600&fit=crop"
        products={maskProducts}
        backgroundColor="bg-slate-50"
        textColor="text-slate-900"
        accent="text-slate-600"
      />

      {/* Socks Section */}
      <CategoryShowcase
        title="Premium Antibacterial Socks"
        subtitle="THE BEST QUALITY SOCKS YOU CAN FIND IN BANGLADESH"
        description="Visit Store"
        featuredImage="https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop"
        products={sockProducts}
        backgroundColor="bg-teal-50"
        textColor="text-teal-900"
        accent="text-teal-600"
      />
    </div>
  );
}
