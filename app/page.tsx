import { HeroSection } from '@/components/sections/hero';
import { PartnersSection } from '@/components/sections/partners';
import { StatsSection } from '@/components/sections/stats';
import { CourseSegmentationSection } from '@/components/sections/course-segmentation';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { AccredianEdgeSection } from '@/components/sections/accredian-edge';
import { CATFrameworkSection } from '@/components/sections/cat-framework';
import { DomainExpertiseSection } from '@/components/sections/domain-expertise';
import { SkillEnhancementSection } from '@/components/sections/skill-enhancement';
import { HowItWorksSection } from '@/components/sections/how-it-works';
import { FAQSection } from '@/components/sections/faq';

export default function Home() {
  return (
    <main className="bg-white">
      <HeroSection />
      <StatsSection />
      <PartnersSection />
      <AccredianEdgeSection />
      <DomainExpertiseSection />
      <CourseSegmentationSection />
      <SkillEnhancementSection />
      <CATFrameworkSection />
      <HowItWorksSection />
      <FAQSection />
      <TestimonialsSection />
    </main>
  );
}
