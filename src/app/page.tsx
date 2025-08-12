import { FabriHero } from "@/components/sections/FabriHero";
import { CategoryNav } from "@/components/sections/CategoryNav";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { FeaturedProductShowcase } from "@/components/sections/FeaturedProductShowcase";
import { LifestyleSections } from "@/components/sections/LifestyleSections";
import { CategorySections } from "@/components/sections/CategorySections";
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
      <FabriHero />
      <CategoryNav />
      <PromoBanner />
      <NewArrivals />
      <FeaturedCollections />
      <FeaturedProductShowcase />
      <LifestyleSections />
      <CategorySections />
    </>
  );
}
