import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-accent font-sans selection:bg-lime-400 selection:text-accent">
      <IntroLoader />
      <SiteHeader />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
