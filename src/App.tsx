import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandMarquee } from './components/BrandMarquee';
import { SignatureShowcase3D } from './components/SignatureShowcase3D';
import { MenuGallerySection } from './components/MenuGallerySection';
import { BranchesSection } from './components/BranchesSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'menu', 'branches', 'gallery', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden bg-brand-navyDeep text-white">
        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection />
          <BrandMarquee />
          <SignatureShowcase3D />
          <MenuGallerySection />
          <BranchesSection />
          <GallerySection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
