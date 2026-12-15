const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'isotope', label: 'Isotope' },
    { id: 'world', label: 'World' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'studio', label: 'Studio' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-background border-t border-border/60 py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#22d3ee]" />
            <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
              Pale <span className="text-primary">Thread</span> Games
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-muted-foreground/80">
            © {currentYear} Pale Thread Games
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
