interface IsotopeShowcaseProps {
  onOpenArt: (artId: string) => void;
}

const IsotopeShowcase = ({ onOpenArt }: IsotopeShowcaseProps) => {
  return (
    <section
      id="isotope"
      className="relative py-24 md:py-32 bg-background border-t border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Minimal Evocative Premise */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">
            The Vessel // ISO-08
          </p>
          <h2 className="text-foreground mb-5">
            Piece Yourself Back Together.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            An atmospheric scientific-horror Metroidvania. Navigate a collapsing civilization inside
            a patched-together containment shell—and confront the quiet force pulling everything
            apart.
          </p>
        </div>

        {/* Two Large Art-Led Feature Plates */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => onOpenArt('iso08-study')}
            className="lg:col-span-7 group relative overflow-hidden rounded-xl border border-border/80 bg-card text-left transition-all duration-500 hover:border-primary/50 hover:shadow-[0_24px_60px_-20px_rgba(34,211,238,0.28)]"
          >
            <div className="aspect-video w-full overflow-hidden">
              <img
                src="/art/isotope-iso08-study.jpg"
                alt="ISO-08 vessel concept study in an abandoned concrete research hall"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-1">
                  Vessel Study
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-foreground">
                  ISO-08
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">
                Inspect ↗
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenArt('workbench-sanctuary')}
            className="lg:col-span-5 group relative overflow-hidden rounded-xl border border-border/80 bg-card text-left transition-all duration-500 hover:border-primary/50 hover:shadow-[0_24px_60px_-20px_rgba(34,211,238,0.28)]"
          >
            <div className="aspect-video lg:aspect-auto lg:h-full w-full overflow-hidden">
              <img
                src="/art/isotope-workbench-sanctuary.jpg"
                alt="ISO-08 beside a dimly lit bunker workbench scattered with salvaged armor plates"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-1">
                  Sanctuary
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-foreground">
                  Reassembly
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">
                Inspect ↗
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IsotopeShowcase;
