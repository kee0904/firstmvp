import SectionContainer from './SectionContainer';

export default function HeroSection() {
  return (
    <SectionContainer className="pt-14 sm:pt-20 lg:pt-24">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur md:p-10">
        <p className="mb-4 inline-flex items-center rounded-full border border-indigo-300/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-200">
          AI Growth Intelligence
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          Track smarter. Predict faster. Optimize growth with AI.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-lg">
          GrowthPulse gives founders and marketers real-time analytics, predictive forecasts, and automated recommendations to scale with confidence.
        </p>

        <form className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            Work email
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="Enter your work email"
            className="w-full rounded-xl2 border border-white/15 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl2 bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Start Free Trial
          </button>
          <button
            type="button"
            className="rounded-xl2 border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          >
            View Demo
          </button>
        </form>
      </div>
    </SectionContainer>
  );
}
