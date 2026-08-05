import Navbar from "@/components/navbar";
import HeroSection from "@/components/sections";
import SkillGalaxy from "@/components/skills";
import BentoProjectsGrid from "@/components/projects";
import FooterWidgets from "@/components/footer-widgets";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-[#FF6B6B]/30 selection:text-[#FF6B6B]">
      <Navbar />
      <HeroSection />
      <SkillGalaxy />
      <BentoProjectsGrid />
      <FooterWidgets />
    </main>
  );
}
