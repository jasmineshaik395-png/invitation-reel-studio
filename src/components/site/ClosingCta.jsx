export default function ClosingCta() {
  return (
    <section id="about" className="scroll-mt-20 bg-[#2c221e] px-5 py-20 text-center sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-[30px] text-gold-soft">✿</div>
        <div className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-soft">
          The best stories are shared
        </div>
        <h2 className="mt-4 font-heading text-[clamp(2.1rem,5vw,3.2rem)] font-bold leading-tight tracking-[-0.02em] text-cream">
          Make room for <em className="font-semibold text-gold-soft">memories.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-[#d8cfc2]">
          Every celebration starts with an invitation. Make yours feel like you — free, in your browser, no account needed.
        </p>
        <a href="#studio" className="mt-8 inline-flex items-center gap-4 bg-cream px-6 py-4 text-[12px] font-medium text-ink transition-colors hover:bg-white">
          Create your invitation ↗
        </a>
      </div>
    </section>
  );
}