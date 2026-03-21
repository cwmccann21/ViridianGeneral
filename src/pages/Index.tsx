import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ROISection from "@/components/ROISection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ResultsSection from "@/components/ResultsSection";
import WhoItsForSection from "@/components/WhoItsForSection";
import DemoSection from "@/components/DemoSection";
import FinalCTASection from "@/components/FinalCTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ROISection />
      <HowItWorksSection />
      <ResultsSection />
      <WhoItsForSection />
      <DemoSection />
      <FinalCTASection />
    </div>
  );
};

export default Index;
