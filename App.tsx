import {useCallback, useEffect, useState} from 'react';
import {AboutAndContactSection} from './components/AboutAndContactSection';
import {ArchitectureSection} from './components/ArchitectureSection';
import {GallerySection} from './components/GallerySection';
import {HeroShowcase} from './components/HeroShowcase';
import {LightboxModal} from './components/LightboxModal';
import {Navbar} from './components/Navbar';
import {ARCHITECTURAL_SCENES} from './data/residence';

const SECTION_IDS = ['home', 'architecture', 'gallery', 'about', 'contact'];

export default function App() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F1EA]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroShowcase
          scenes={ARCHITECTURAL_SCENES}
          activeIndex={activeSceneIndex}
          onSelectScene={setActiveSceneIndex}
          onOpenLightbox={setLightboxIndex}
          onExploreArchitecture={() => handleNavigate('architecture')}
        />

        <ArchitectureSection />

        <GallerySection
          scenes={ARCHITECTURAL_SCENES}
          onOpenLightbox={setLightboxIndex}
          onSyncHeroScene={setActiveSceneIndex}
        />

        <AboutAndContactSection onNavigate={handleNavigate} />
      </main>

      <LightboxModal
        scenes={ARCHITECTURAL_SCENES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
