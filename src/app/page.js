import AboutSection from "@/components/about/AboutSection";
import DemoSection from "@/components/demo/DemoSection";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <main className="flex flex-col gap-10 lg:gap-14">
      <HeroSection />
      <DemoSection />
      <AboutSection />
    </main>
  );
}
