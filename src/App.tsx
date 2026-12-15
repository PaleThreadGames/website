import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IsotopeShowcase from './components/IsotopeShowcase';
import BiomesExplorer from './components/BiomesExplorer';
import { ConceptGallery, ArtLightbox } from './components/ConceptGallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CONCEPT_ART } from './data/isotopeData';

function App() {
  const [activeArtId, setActiveArtId] = useState<string | null>(null);
  const activeArt = CONCEPT_ART.find((item) => item.id === activeArtId) ?? null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero onOpenArt={setActiveArtId} />
        <IsotopeShowcase onOpenArt={setActiveArtId} />
        <BiomesExplorer onOpenArt={setActiveArtId} />
        <ConceptGallery onOpenArt={setActiveArtId} />
        <About onOpenArt={setActiveArtId} />
        <Contact />
      </main>
      <Footer />

      <ArtLightbox
        activeArt={activeArt}
        onClose={() => setActiveArtId(null)}
        onSelect={setActiveArtId}
      />
    </div>
  );
}

export default App;
