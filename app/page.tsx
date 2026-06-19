import { ExperiencesSection } from "@/components/ExperiencesSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HomeScrollReveals } from "@/components/HomeScrollReveals";
import { IntroSection } from "@/components/IntroSection";
import { Navbar } from "@/components/Navbar";
import { TaglineSection } from "@/components/TaglineSection";

export default function Home() {
  return (
    <>
      <HomeScrollReveals />
      <Navbar />
      <main className="mx-auto max-w-[1440px]">
        <HeroSection />
        <IntroSection />
        <TaglineSection />
        <ExperiencesSection />
        <FeaturedProjects />
      </main>
      <Footer />
    </>
  );
}
