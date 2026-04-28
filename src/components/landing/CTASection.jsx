import RevealBlock from './RevealBlock.jsx';

function CTASection() {
  return (
    <section id="consultation" className="bg-surface-low px-5 py-24 text-center sm:px-8 lg:py-40">
      <RevealBlock className="mx-auto max-w-3xl">
        <h2 className="mx-auto max-w-2xl text-3xl font-medium leading-tight tracking-normal text-primary sm:text-4xl">
          Your New Chapter Starts with a Conversation.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg">
          Take the first step toward clarity and resolution. Schedule a confidential consultation with our team today.
        </p>
        <a
          href="mailto:hello@luminalaw.example?subject=Free%20consultation"
          className="mt-10 inline-flex min-h-14 items-center justify-center rounded bg-primary px-9 text-center text-xs font-bold uppercase tracking-[0.15em] text-white shadow-button transition hover:bg-amber hover:text-primary"
        >
          Start Your Consultation
        </a>
      </RevealBlock>
    </section>
  );
}

export default CTASection;
