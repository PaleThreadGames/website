import { STUDIO_GAMES } from '@/data/isotopeData';
import { Badge } from '@/components/ui/badge';

interface AboutProps {
  onOpenArt: (artId: string) => void;
}

const About = ({ onOpenArt }: AboutProps) => {
  return (
    <section
      id="studio"
      className="relative py-24 md:py-32 section-bg-about border-t border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
            Pale Thread Games
          </p>
          <h2 className="text-foreground mb-4">Our Projects</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            An independent studio crafting atmospheric metroidvanias and replayable roguelikes.
          </p>
        </div>

        <div id="games" className="grid lg:grid-cols-12 gap-6 scroll-mt-24">
          {STUDIO_GAMES.map((game) =>
            game.featured ? (
              <button
                key={game.id}
                type="button"
                onClick={() => onOpenArt('hero-keyart')}
                className="lg:col-span-7 group relative overflow-hidden rounded-2xl border border-border/80 bg-card text-left transition-all duration-500 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.28)]"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={game.image}
                    alt={`${game.title} key art`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {game.genre.map((g) => (
                    <Badge
                      key={g}
                      className="bg-background/75 backdrop-blur-md border-primary/35 text-primary font-mono text-[10px] uppercase"
                    >
                      {g}
                    </Badge>
                  ))}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
                    {game.title}
                  </h3>
                  <p className="text-sm text-foreground/80 max-w-lg leading-relaxed">
                    {game.description}
                  </p>
                </div>
              </button>
            ) : (
              <div
                key={game.id}
                className="lg:col-span-5 card-industrial rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-border/80 bg-industrial-grid"
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {game.genre.map((g) => (
                      <Badge key={g} variant="outline" className="font-mono text-[10px] uppercase">
                        {g}
                      </Badge>
                    ))}
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground mb-2">
                    In Prototyping
                  </p>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                    {game.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {game.description}
                  </p>
                </div>

                <p className="font-mono text-xs uppercase tracking-widest text-primary/80 pt-8 border-t border-border/60 mt-8">
                  First look coming soon
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
