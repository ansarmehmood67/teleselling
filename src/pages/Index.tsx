import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import VideoSection from "@/components/VideoSection";
import CosaOttieni from "@/components/CosaOttieni";
import PercheFunziona from "@/components/PercheFunziona";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import BlackFridayBanner from "@/components/BlackFridayBanner";

const Index = () => {
  return (
    <div className="min-h-screen">
      <BlackFridayBanner />
      <Navigation />
      <Hero />
      <VideoSection />
      <CosaOttieni />
      <PercheFunziona />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
