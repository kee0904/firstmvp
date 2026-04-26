import SectionContainer from './SectionContainer';

const steps = [
  { title: 'Connect your data', description: 'Link your core tools in a few clicks with secure, no-code integrations.' },
  { title: 'Let AI analyze trends', description: 'Our models process your metrics continuously to surface what matters most.' },
  { title: 'Act on clear recommendations', description: 'Get prioritized actions to improve pipeline, retention, and revenue growth.' },
];

export default function HowItWorksSection() {
  return (
    <SectionContainer className="pt-14 sm:pt-20">
      <h2 className="text-center text-2xl font-semibold text-white sm:text-4xl">How it works</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-200">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
