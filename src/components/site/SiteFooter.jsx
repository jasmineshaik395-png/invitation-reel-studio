export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-[22px] leading-none text-gold">✳</span>
          <span className="leading-[0.9]">
            <span className="block font-heading text-[19px] font-bold tracking-tight text-ink">invitationreel</span>
            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.38em] text-muted-foreground">
              Studio
            </span>
          </span>
        </div>
        <nav className="flex flex-wrap gap-6 text-[11px] text-muted-foreground">
          <a href="#studio" className="hover:text-gold">Studio</a>
          <a href="#templates" className="hover:text-gold">Templates</a>
          <a href="#how" className="hover:text-gold">How it works</a>
          <a href="#about" className="hover:text-gold">About</a>
        </nav>
        <p className="text-[10px] leading-relaxed text-muted-foreground">
          Designs are made and saved in your own browser.
        </p>
      </div>
    </footer>
  );
}