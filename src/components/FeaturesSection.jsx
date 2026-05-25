import SectionContainer from './SectionContainer';

const features = [
  {
    title: 'Real-time analytics',
    description: 'Monitor revenue, traffic, and campaign ROI from one live dashboard.',
  },
  {
    title: 'Predictive insights',
    description: 'Forecast growth trends and identify risks before they impact results.',
  },
  {
    title: 'Automated reports',
    description: 'Get AI-generated weekly summaries delivered to your inbox and Slack.',
  },
  {
    title: 'Easy integrations',
    description: 'Connect your CRM, ad platforms, billing tools, and analytics stack in minutes.',
  },
];

export default function FeaturesSection() {
  return (
    <SectionContainer id="features" className="pt-14 sm:pt-20">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-white sm:text-4xl">Built for modern growth teams</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-300">Everything you need to measure performance, predict outcomes, and execute faster.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
