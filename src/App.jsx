import AmbientBackground from './components/AmbientBackground';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import AboutSection from './sections/AboutSection';
import AchievementsSection from './sections/AchievementsSection';
import CertificationsSection from './sections/CertificationsSection';
import ContactSection from './sections/ContactSection';
import EducationSection from './sections/EducationSection';
import Footer from './sections/Footer';
import HeroSection from './sections/HeroSection';
import InterestsSection from './sections/InterestsSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050814] text-slate-100">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <AmbientBackground />
      <CursorGlow />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <CertificationsSection />
        <InterestsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
