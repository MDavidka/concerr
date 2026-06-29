import { SectionHero } from "@/components/sections/hero";

export default function HomePage() {
  return (
    <SectionHero
      title="Discover Your Next Smartphone"
      description="Explore the latest models, compare features, and find the perfect phone for your needs at our store."
      primaryCta={{ label: "Shop Now", href: "/products" }}
      secondaryCta={{ label: "Learn More", href: "/about" }}
    />
  );
}