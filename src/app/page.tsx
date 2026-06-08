import { HeroFeatured } from "@/components/sections/hero-featured";
import { CourseMarquee } from "@/components/sections/course-marquee";
import { CourseListsByCategory } from "@/components/sections/course-lists-by-category";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <HeroFeatured />
      <CourseMarquee />
      <CourseListsByCategory />
      <PromotionsSection />
      <ReviewsSection />
      <CTA />
    </>
  );
}
