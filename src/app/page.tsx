import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Hero } from "@/components/sections/Hero";
import { ProblemStatement } from "@/components/sections/ProblemStatement";
import { SolutionShowcase } from "@/components/sections/SolutionShowcase";
import { ProductPresentation } from "@/components/sections/ProductPresentation";
import { Statistics } from "@/components/sections/Statistics";
import { Storytelling } from "@/components/sections/Storytelling";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <PageTransition>
      <Header />
      <main>
        <Hero />
        <SectionDivider />
        <ProblemStatement />
        <SectionDivider />
        <SolutionShowcase />
        <SectionDivider />
        <ProductPresentation />
        <SectionDivider />
        <Statistics />
        <Storytelling />
        <SectionDivider />
        <FeaturesGrid />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <BlogPreview />
        <SectionDivider />
        <CTASection />
      </main>
      <Footer />
    </PageTransition>
  );
}
