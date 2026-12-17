import { useState } from 'react';
import { WORLD_BIOMES } from '@/data/isotopeData';
import { cn } from '@/lib/utils';

interface BiomesExplorerProps {
  onOpenArt: (artId: string) => void;
}

const BiomesExplorer = ({ onOpenArt }: BiomesExplorerProps) => {
  const [activeBiomeId, setActiveBiomeId] = useState(WORLD_BIOMES[0].id);
  const activeBiome = WORLD_BIOMES.find((b) => b.id === activeBiomeId) ?? WORLD_BIOMES[0];

  return (
    <section
      id="world"
      className="relative py-24 md:py-32 bg-surface border-t border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
              The World
            </p>
            <h2 className="text-foreground">Into the Quiet</h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            0{WORLD_BIOMES.length} Zones // Select to Preview
          </p>
        </div>

        {/* Full-Width Cinema Art Stage */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/80 bg-background mb-5 group">
          {WORLD_BIOMES.map((biome) => (
            <img
              key={biome.id}
              src={biome.src}
              alt={biome.alt}
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-all duration-700',
                biome.id === activeBiome.id
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.03] pointer-events-none'
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/15 to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={() => onOpenArt(activeBiome.artId)}
            className="absolute top-4 right-4 rounded-md border border-border/70 bg-background/65 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
          >
            Inspect 2K ↗
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-1.5">
                Zone {activeBiome.code}
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-foreground mb-2">
                {activeBiome.name}
              </h3>
              <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                {activeBiome.moodLine}
              </p>
            </div>
          </div>
        </div>

        {/* 6-Zone Widescreen Thumbnail Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {WORLD_BIOMES.map((biome) => {
            const isSelected = biome.id === activeBiome.id;
            return (
              <button
                key={biome.id}
                type="button"
                onClick={() => setActiveBiomeId(biome.id)}
                className={cn(
                  'group relative overflow-hidden rounded-xl border text-left transition-all duration-300',
                  isSelected
                    ? 'border-primary shadow-[0_0_25px_-8px_rgba(34,211,238,0.45)]'
                    : 'border-border/70 opacity-65 hover:opacity-100 hover:border-primary/40'
                )}
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={biome.src}
                    alt={biome.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary block">
                    {biome.code}
                  </span>
                  <p className="font-display text-xs font-semibold text-foreground truncate">
                    {biome.name.replace(/^The /, '')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BiomesExplorer;
