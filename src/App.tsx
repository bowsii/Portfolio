import Background3D from './components/Background3D';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import CertificationsSection from './sections/CertificationsSection';
import ResumeSection from './sections/ResumeSection';
import StudioSection from './sections/StudioSection';
import ContactSection from './sections/ContactSection';

function App() {
  return (
    <main
      className="font-kanit relative"
      style={{
        background: '#0E0D0C',
        overflowX: 'clip',
        minHeight: '100vh',
      }}
    >
      {/* 3D Ambient Spatial Depth Background Canvas */}
      <Background3D />

      <div className="relative z-10">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <CertificationsSection />
        <ResumeSection />
        <StudioSection />
        <ContactSection />
      </div>
    </main>
  );
}

export default App;
