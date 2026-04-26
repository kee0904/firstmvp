import SectionContainer from './SectionContainer';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <SectionContainer className="flex flex-col items-start justify-between gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:py-0">
        <p className="font-semibold text-slate-200">GrowthPulse</p>
        <nav className="flex flex-wrap gap-4">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Contact</a>
        </nav>
      </SectionContainer>
    </footer>
  );
}
