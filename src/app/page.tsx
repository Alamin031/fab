import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { BlogSection } from "@/components/sections/BlogSection";
import { generateStructuredData } from "@/lib/utils";
import { siteConfig } from "@/lib/data";

export default function HomePage() {
  const structuredData = generateStructuredData({
    type: 'Organization',
    name: siteConfig.name,
    description: siteConfig.description,
    url: '/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <Hero />
      <ProductGrid />
      <BlogSection />
    </>
  );
}
