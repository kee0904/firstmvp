import SectionContainer from './SectionContainer';

const plans = [
  { name: 'Basic', price: '$39', desc: 'Perfect for early-stage teams getting started.', cta: 'Start Basic', featured: false },
  { name: 'Pro', price: '$99', desc: 'For scaling startups that need deeper insights.', cta: 'Start Free Trial', featured: true },
  { name: 'Enterprise', price: 'Custom', desc: 'Advanced controls and dedicated support at scale.', cta: 'Contact Sales', featured: false },
];

export default function PricingSection() {
  return (
    <SectionContainer id="pricing" className="pt-14 sm:pt-20">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-white sm:text-4xl">Simple pricing for every growth stage</h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`rounded-2xl border p-6 shadow-soft ${
              plan.featured
                ? 'border-indigo-300/40 bg-indigo-500/15 ring-1 ring-indigo-300/30'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
            <p className="mt-3 text-3xl font-semibold text-white">{plan.price}</p>
            <p className="mt-2 text-sm text-slate-300">{plan.desc}</p>
            <button
              type="button"
              className={`mt-6 w-full rounded-xl2 px-4 py-3 text-sm font-semibold transition ${
                plan.featured
                  ? 'bg-brand-500 text-white hover:bg-brand-600'
                  : 'border border-white/15 bg-white/10 text-slate-100 hover:bg-white/15'
              }`}
            >
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
