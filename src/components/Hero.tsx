import { Button } from '@/components/ui/button';
import { ParticleField } from '@/components/ParticleField';

interface HeroProps {
  onOpenArt: (artId: string) => void;
}

const Hero = ({ onOpenArt }: HeroProps) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20"
    >
      {/* Full-bleed Quiet Atmospheric Key Art */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/art/isotope-hero-keyart.jpg"
          alt="ISO-08 overlooking a fog-drenched ruined city and The Null Point"
          className="h-full w-full object-cover object-[72%_center] sm:object-right animate-ken-burns select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,9,13,0.92) 0%, rgba(7,9,13,0.72) 34%, rgba(7,9,13,0.22) 66%, rgba(7,9,13,0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,9,13,0.45) 0%, transparent 25%, transparent 74%, rgba(7,9,13,1) 100%)',
          }}
        />
      </div>

      {/* Subtle floating dust motes */}
      <ParticleField className="z-10 opacity-60" count={26} />

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary/90 mb-4">
            Pale Thread Games // In Development
          </p>

          <h1 className="text-foreground uppercase tracking-[0.08em] text-6xl sm:text-7xl lg:text-8xl mb-5 cherenkov-text-glow">
            ISOTOPE
          </h1>

          <p className="text-lg sm:text-xl text-foreground/85 leading-relaxed mb-9 max-w-md font-light">
            A fractured vessel. A world unraveling into stillness.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => scrollTo('isotope')}
              className="cherenkov-glow font-display uppercase tracking-widest text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
            >
              Explore
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo('gallery')}
              className="border-foreground/25 bg-background/45 backdrop-blur-md font-display uppercase tracking-widest text-sm font-semibold hover:border-primary/70 hover:bg-primary/10 transition-transform duration-200 hover:-translate-y-0.5"
            >
              Concept Art
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={() => onOpenArt('hero-keyart')}
        className="hidden md:inline-flex items-center gap-2 absolute bottom-8 right-8 z-20 rounded-md border border-border/70 bg-background/55 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/60 hover:text-primary"
      >
        Full Art ↗
      </button>

      <button
        onClick={() => scrollTo('isotope')}
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 text-muted-foreground/70 hover:text-primary transition-colors"
      >
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-current p-1">
          <span className="h-1.5 w-1 rounded-full bg-primary animate-bounce" />
        </span>
      </button>
    </section>
  );
};

export default Hero;
