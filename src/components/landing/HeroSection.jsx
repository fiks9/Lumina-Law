function HeroSection() {
  return (
    <section id="top" className="relative isolate min-h-[760px] overflow-hidden bg-surface pt-16 sm:min-h-[920px] sm:pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(255,255,255,0.9),transparent_28%),linear-gradient(180deg,#d8dadc_0%,#f7f9fb_74%)]" />
      <div className="absolute bottom-[24%] left-0 -z-10 h-24 w-full rounded-[50%] border-t border-white/80 bg-white/35 blur-sm" />
      <div className="absolute bottom-[17%] left-[24%] -z-10 h-28 w-28 rounded-full border border-white/80 opacity-70 animate-pulse-ring sm:h-40 sm:w-40" />
      <div className="absolute bottom-[15%] right-[18%] -z-10 h-32 w-32 rounded-full border border-white/80 opacity-60 animate-pulse-ring sm:h-48 sm:w-48" />

      <div className="mx-auto flex min-h-[calc(760px-4rem)] max-w-7xl items-center px-5 py-24 sm:min-h-[calc(920px-5rem)] sm:px-8">
        <div className="max-w-3xl animate-rise">
          <h1 className="max-w-[11ch] text-5xl font-semibold leading-[1.04] tracking-normal text-primary sm:text-6xl lg:text-7xl">
            Fair Transitions. Certain Futures.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-on-surface-variant sm:text-xl">
            Expert legal guidance to navigate complex life changes with clarity, protecting what matters most while minimizing
            emotional and financial friction.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#consultation"
              className="inline-flex min-h-14 items-center justify-center rounded bg-primary px-7 text-center text-xs font-bold uppercase tracking-[0.15em] text-white shadow-button transition hover:bg-amber hover:text-primary"
            >
              Book Free Online Consultation
            </a>
            <a
              href="#our-approach"
              className="inline-flex min-h-14 items-center justify-center rounded border border-outline px-7 text-center text-xs font-bold uppercase tracking-[0.15em] text-primary transition hover:border-amber hover:text-secondary"
            >
              Learn About Our Approach
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
