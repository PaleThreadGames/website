import { useEffect, useState } from 'react';
import { CONCEPT_ART } from '@/data/isotopeData';
import { ConceptArtGroup, ConceptArtItem } from '@/types';
import { cn } from '@/lib/utils';

interface ConceptGalleryProps {
  onOpenArt: (artId: string) => void;
}

type GalleryFilter = 'all' | ConceptArtGroup;

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'world', label: 'World' },
  { id: 'creatures', label: 'Creatures & Bosses' },
  { id: 'vessel', label: 'Vessel & Action' },
];

export const ConceptGallery = ({ onOpenArt }: ConceptGalleryProps) => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');

  const visiblePlates =
    activeFilter === 'all'
      ? CONCEPT_ART
      : CONCEPT_ART.filter((item) => item.group === activeFilter);

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 bg-background border-t border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
              Concept Art // {CONCEPT_ART.length} Plates
            </p>
            <h2 className="text-foreground">Visual Archive</h2>
          </div>

          {/* Clean Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter concept art">
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              const count =
                filter.id === 'all'
                  ? CONCEPT_ART.length
                  : CONCEPT_ART.filter((p) => p.group === filter.id).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200',
                    selected
                      ? 'border-primary bg-primary/15 text-primary shadow-[0_0_18px_-6px_rgba(34,211,238,0.5)]'
                      : 'border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  )}
                >
                  {filter.label} <span className="opacity-60 ml-1">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePlates.map((piece, idx) => (
            <button
              key={piece.id}
              type="button"
              onClick={() => onOpenArt(piece.id)}
              className={cn(
                'group relative overflow-hidden rounded-xl border border-border/80 bg-card text-left transition-all duration-500 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]',
                idx === 0 && activeFilter === 'all' && 'md:col-span-2 lg:col-span-2'
              )}
            >
              <div
                className={cn(
                  'w-full overflow-hidden',
                  idx === 0 && activeFilter === 'all' ? 'aspect-video lg:aspect-[21/10]' : 'aspect-video'
                )}
              >
                <img
                  src={piece.src}
                  alt={piece.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary block mb-0.5">
                    {piece.category}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {piece.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  ↗
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ArtLightboxProps {
  activeArt: ConceptArtItem | null;
  onClose: () => void;
  onSelect: (artId: string) => void;
}

export const ArtLightbox = ({ activeArt, onClose, onSelect }: ArtLightboxProps) => {
  useEffect(() => {
    if (!activeArt) return;
    const currentIndex = CONCEPT_ART.findIndex((item) => item.id === activeArt.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = CONCEPT_ART[(currentIndex + 1) % CONCEPT_ART.length];
        onSelect(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev = CONCEPT_ART[(currentIndex - 1 + CONCEPT_ART.length) % CONCEPT_ART.length];
        onSelect(prev.id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArt, onClose, onSelect]);

  if (!activeArt) return null;

  const currentIndex = CONCEPT_ART.findIndex((item) => item.id === activeArt.id);
  const prevItem = CONCEPT_ART[(currentIndex - 1 + CONCEPT_ART.length) % CONCEPT_ART.length];
  const nextItem = CONCEPT_ART[(currentIndex + 1) % CONCEPT_ART.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeArt.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl rounded-2xl border border-border bg-card/95 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-widest text-primary shrink-0">
              {activeArt.category}
            </span>
            <span className="text-border">|</span>
            <h3 className="font-display text-base sm:text-lg font-semibold text-foreground truncate">
              {activeArt.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline font-mono text-xs text-muted-foreground mr-2">
              {currentIndex + 1} / {CONCEPT_ART.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect(prevItem.id)}
              aria-label="Previous concept art"
              className="rounded-md border border-border bg-background/80 px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => onSelect(nextItem.id)}
              aria-label="Next concept art"
              className="rounded-md border border-border bg-background/80 px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              →
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="rounded-md border border-border bg-background/80 p-1.5 text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
          <img
            src={activeArt.src}
            alt={activeArt.alt}
            className="max-h-[75vh] w-full object-contain"
          />
        </div>

        <div className="px-6 py-4 bg-card border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">{activeArt.caption}</p>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground/70 shrink-0">
            ISOTOPE // Pale Thread Games
          </span>
        </div>
      </div>
    </div>
  );
};
