const STEPS = [
  {
    n: "01",
    icon: "✎",
    title: "Share your details",
    body: "Tell us what you're celebrating, who's invited, and where the magic happens.",
  },
  {
    n: "02",
    icon: "✿",
    title: "Find your style",
    body: "Start from a template, then change colours, patterns, fonts, photo and ornaments.",
  },
  {
    n: "03",
    icon: "↗",
    title: "Save & share",
    body: "Download a PNG, JPG, SVG or PDF — or render a short animated reel right in your browser.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-y border-line bg-sand px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="eyebrow">A little magic, three steps</div>
        <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,2.9rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
          From idea to <em className="font-semibold text-gold">invitation.</em>
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.n} className="relative border-t border-line pt-6">
              <div className="flex items-center justify-between">
                <span className="font-heading text-[12px] text-gold">{step.n}</span>
                <span className="text-[22px] text-gold/80">{step.icon}</span>
              </div>
              <h3 className="mt-5 font-heading text-[22px] font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}