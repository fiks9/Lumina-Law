import { GavelIcon, ScaleIcon, ShieldIcon } from './icons.jsx';
import RevealBlock from './RevealBlock.jsx';

const benefits = [
  {
    title: 'Asset Protection',
    copy: 'Strategic planning to safeguard your financial future, from businesses and real estate to retirement accounts.',
    icon: ShieldIcon,
  },
  {
    title: 'Minimize Friction',
    copy: 'We prioritize negotiation and mediation to reduce conflict, preserving relationships and reducing costly litigation where possible.',
    icon: ScaleIcon,
  },
  {
    title: 'Expert Representation',
    copy: 'When litigation is necessary, our seasoned trial attorneys provide robust, strategic representation in the courtroom.',
    icon: GavelIcon,
  },
];

function ProblemSection() {
  return (
    <section id="divorce" className="bg-surface-low px-5 py-24 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <RevealBlock className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-tight tracking-normal text-primary sm:text-4xl">
            Navigating the Complexity Alone is Hard.
          </h2>
          <p className="mt-5 text-base leading-7 text-on-surface-variant sm:text-lg">
            Divorce and separation involve intricate financial, emotional, and legal entanglements. Without expert guidance,
            missteps can jeopardize your assets and peace of mind.
          </p>
        </RevealBlock>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {benefits.map(({ title, copy, icon: Icon }, index) => (
            <RevealBlock
              as="article"
              key={title}
              delayClass={['', 'delay-100', 'delay-200'][index]}
              className="rounded-lg border border-outline-variant/70 bg-white/40 p-8 transition hover:bg-white hover:shadow-soft sm:p-10"
            >
              <Icon />
              <h3 className="mt-7 text-xl font-semibold leading-tight text-primary sm:text-2xl">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-on-surface-variant sm:text-base">{copy}</p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
