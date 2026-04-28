import { ChartIcon, HandshakeIcon, VideoIcon } from './icons.jsx';
import RevealBlock from './RevealBlock.jsx';

const consultationImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB7d6R1glnYlN_sCNAtR_3KKvI0ySsVm_xiDeco1jlmBMnohlXBCAvqtHpa3N1YXddM7t2-iB38Pvf1dNnM7B-gqr7NcobqkpJJJJYxAMXWTm0z4hNPzabGuV18ag_oMyqXqrLybBJ1Txl5PL18udwPlA2kas2dBKqC9HWDaT41bcS4L5f52s97FiHs2imvIrn5S6X-OGMitvrDGVeAhn7TyucrAAB11LukXn7zSuAgF5vFGX2qoNSnbEDQ2e-SZiR8f8fqDcpHWMeY';

const methods = [
  {
    title: 'Online Consultations',
    copy: 'Secure, convenient video meetings that fit your schedule.',
    icon: VideoIcon,
  },
  {
    title: '24/7 Case Tracking',
    copy: 'Real-time access to documents, deadlines, and case progress through our secure client portal.',
    icon: ChartIcon,
  },
  {
    title: 'Collaborative Approach',
    copy: 'Working with financial experts and mediators to find comprehensive solutions.',
    icon: HandshakeIcon,
  },
];

function SolutionSection() {
  return (
    <section id="our-approach" className="bg-surface-lowest px-5 py-24 sm:px-8 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <RevealBlock className="lg:col-span-5">
          <h2 className="text-3xl font-medium leading-tight tracking-normal text-primary sm:text-4xl">
            Our Method: Clarity Through Conflict.
          </h2>
          <p className="mt-6 text-base leading-7 text-on-surface-variant sm:text-lg">
            We combine deep legal expertise with modern technology to provide transparent, accessible, and strategic
            representation tailored to your unique situation.
          </p>
          <div className="mt-9 space-y-6">
            {methods.map(({ title, copy, icon: Icon }) => (
              <div key={title} className="flex gap-5">
                <Icon />
                <div>
                  <h3 className="text-lg font-semibold text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-on-surface-variant sm:text-base">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
        <RevealBlock className="relative lg:col-span-7" delayClass="delay-150">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-lg bg-amber-soft/45" />
          <img
            src={consultationImage}
            alt="Attorney reviewing client documents on a tablet"
            className="relative z-0 h-full max-h-[560px] w-full rounded-lg object-cover shadow-soft"
          />
        </RevealBlock>
      </div>
    </section>
  );
}

export default SolutionSection;
