import CelestialFrame from "@/components/landing/CelestialFrame";
import ComingSoonTitle from "@/components/landing/ComingSoonTitle";
import LogoImage from "@/components/landing/LogoImage";

export default function HeroMark() {
  return (
    <section className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-6">
      <div className="relative aspect-square w-[min(104vw,54vh)] sm:w-[min(68vw,62vh)]">
        <CelestialFrame />
        <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2">
          <LogoImage />
        </div>
      </div>

      <ComingSoonTitle />

      <p className="reveal mt-4 text-center text-[11px] uppercase tracking-[0.24em] text-ink/60 [animation-delay:900ms] sm:text-xs">
        <span className="shimmer-text">Something new is coming.</span>
      </p>
    </section>
  );
}