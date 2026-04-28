import RevealBlock from './RevealBlock.jsx';

function ProofSection() {
  return (
    <section className="relative overflow-hidden bg-tertiary-container px-5 py-24 text-white sm:px-8 lg:py-40">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-primary/40 to-transparent" />
      <RevealBlock className="relative mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-medium leading-tight tracking-normal sm:text-4xl">Trusted by 500+ Families.</h2>
        <div className="mx-auto mt-14 max-w-3xl">
          <blockquote className="text-xl font-semibold italic leading-9 text-amber sm:text-2xl sm:leading-10">
            “Lumina Law didn't just handle my divorce; they provided a roadmap for my future. Their ability to balance
            aggressive advocacy with emotional intelligence made a deeply stressful process manageable. The 24/7 portal kept
            me sane.”
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-tint text-lg font-bold text-white">
              SJ
            </div>
            <div className="text-left">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-white">Sarah J.</p>
              <p className="mt-1 text-sm text-on-primary-container">Former Client</p>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-x-12 gap-y-4 text-lg font-medium text-white/20 sm:text-xl">
          <span>Top Rated 2026</span>
          <span>Legal Excellence</span>
          <span>Avvo 10.0</span>
        </div>
      </RevealBlock>
    </section>
  );
}

export default ProofSection;
