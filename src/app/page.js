import AboutSection from "@/components/about/AboutSection";
import DemoSection from "@/components/demo/DemoSection";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <DemoSection />
      <AboutSection />
    </main>
  );
}
