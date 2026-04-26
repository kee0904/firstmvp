import SectionContainer from './SectionContainer';

const logos = ['Northstar', 'PixelLabs', 'Summitly', 'ScaleOne', 'ApexFlow'];

export default function SocialProofSection() {
  return (
    <SectionContainer className="pt-14 sm:pt-20">
      <div className="space-y-8">
        <div>
          <p className="text-center text-xs uppercase tracking-[0.2em] text-slate-400">Trusted by growth teams worldwide</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {logos.map((logo) => (
              <div key={logo} className="rounded-xl2 border border-white/10 bg-white/5 px-4 py-4 text-center text-sm font-medium text-slate-300">
                {logo}
              </div>
            ))}
          </div>
        </div>
        <blockquote className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-soft md:p-8">
          <p className="text-lg text-slate-100 sm:text-xl">
            “GrowthPulse helped us spot churn risks 3 weeks earlier and boost conversion by 29% in one quarter.”
          </p>
          <footer className="mt-3 text-sm text-slate-400">— Maya Chen, Head of Growth at Northstar</footer>
        </blockquote>
      </div>
    </SectionContainer>
  );
}
