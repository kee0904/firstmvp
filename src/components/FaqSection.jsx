import SectionContainer from './SectionContainer';

const faqs = [
  {
    question: 'Do I need technical skills to use GrowthPulse?',
    answer: 'No. GrowthPulse is designed for founders and marketers with a no-code setup and guided onboarding.',
  },
  {
    question: 'How long does setup take?',
    answer: 'Most teams connect their data sources and launch their first dashboard in under 15 minutes.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your plan at any time with no long-term contracts.',
  },
  {
    question: 'What integrations are supported?',
    answer: 'GrowthPulse connects with major CRMs, ad channels, ecommerce, payment, and analytics platforms.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes, every new account gets a free trial so you can evaluate value before committing.',
  },
];

export default function FaqSection() {
  return (
    <SectionContainer className="py-14 sm:py-20">
      <h2 className="text-center text-2xl font-semibold text-white sm:text-4xl">Frequently asked questions</h2>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/5 p-5 open:bg-white/10">
            <summary className="cursor-pointer list-none text-base font-medium text-white">
              <span className="inline-flex items-center gap-3">
                <span className="text-indigo-300 transition group-open:rotate-45">+</span>
                {faq.question}
              </span>
            </summary>
            <p className="mt-3 text-sm text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionContainer>
  );
}
