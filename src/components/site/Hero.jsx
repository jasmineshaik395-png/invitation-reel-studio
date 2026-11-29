import InvitationCard from "@/components/invitation/InvitationCard";
import { defaultDesign } from "@/lib/studio-data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-sand">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="rise max-w-xl">
          <div className="eyebrow flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            Your moment. Your story.
          </div>
          <h1 className="mt-5 font-heading text-[clamp(2.7rem,6vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
            Make every
            <br />
            <em className="font-semibold text-gold">moment</em> memorable.
          </h1>
          <p className="mt-6 max-w-md text-[14px] leading-[1.9] text-muted-foreground">
            Thoughtful invitations for life's most meaningful celebrations. Design yours in minutes,
            with a little help from a lot of style.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-7">
            <a href="#studio" className="inline-flex items-center gap-4 bg-ink px-6 py-4 text-[12px] font-medium text-cream transition-colors hover:bg-[#43332a]">
              Start creating <span className="text-gold-soft">↗</span>
            </a>
            <a href="#templates" className="border-b border-[#c9bca9] pb-1.5 text-[12px] text-muted-foreground transition-colors hover:text-gold">
              Explore the studio ↓
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 text-[10px] tracking-wide text-muted-foreground">
            <span className="tracking-[0.3em] text-gold">✦ ✦ ✦</span>
            Made for your once-in-a-lifetime moments
          </div>
        </div>

        <div className="relative flex min-h-[380px] items-center justify-center sm:min-h-[440px]">
          <div className="absolute right-[6%] top-[6%] h-[300px] w-[300px] rounded-full bg-[#e8d9c4] sm:h-[360px] sm:w-[360px]" />
          <span className="absolute right-[4%] top-2 z-10 text-[70px] text-[#bd9560] sm:text-[86px]">✿</span>
          <span className="absolute bottom-2 left-[2%] z-10 text-[54px] text-[#a77e65] sm:text-[64px]">✾</span>

          <div className="absolute left-0 top-10 z-20 hidden -rotate-[5deg] bg-[#fffdf8] px-4 py-3 text-[10px] tracking-wide text-[#827568] shadow-[0_7px_24px_rgba(75,52,32,0.1)] sm:block">
            A little something special
          </div>

          <div className="relative z-10 w-[236px] rotate-[3deg] bg-white shadow-[0_22px_60px_rgba(109,80,51,0.22)] ring-1 ring-[#c9a76e]/60 sm:w-[262px]">
            <InvitationCard design={defaultDesign} />
          </div>

          <div className="absolute -right-1 bottom-8 z-20 rotate-[4deg] bg-[#fffdf8] px-4 py-3 text-[10px] tracking-wide text-[#827568] shadow-[0_7px_24px_rgba(75,52,32,0.1)]">
            Designed with love <span className="ml-2 text-[#b77968]">♥</span>
          </div>
        </div>
      </div>
    </section>
  );
}