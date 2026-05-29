import {
  HeroSection,
  MarqueeSection,
  AboutSection,
  ServicesSection,
  ProjectsSection,
} from './sections';

function App() {
  return (
    <div className="w-full bg-[#0C0C0C] overflow-x-clip" style={{ fontFamily: "'Kanit', sans-serif" }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}

export default App;
