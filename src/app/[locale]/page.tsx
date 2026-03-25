import TopNav from '@/components/sections/TopNav';
import HeroSection from '@/components/sections/HeroSection';
import ExampleSection from '@/components/sections/ExampleSection';
import TensionSection from '@/components/sections/TensionSection';
import ComparisonSection from '@/components/sections/ComparisonSection';
import WhoIsForSection from '@/components/sections/WhoIsForSection';
import BlueprintSection from '@/components/sections/BlueprintSection';
import CTASection from '@/components/sections/CTASection';
import Footer from '@/components/sections/Footer';
import LanguageSelector from '@/components/LanguageSelector';

export default function HomePage() {
  return (
    <>
      <div className="fixed top-20 right-8 z-50">
        <LanguageSelector />
      </div>
      <TopNav />
      <main>
        <HeroSection />
        <ExampleSection />
        <TensionSection />
        <ComparisonSection />
        <WhoIsForSection />
        <BlueprintSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
