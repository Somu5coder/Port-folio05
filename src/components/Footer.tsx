import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <span className="font-display-italic hero-gradient-text text-4xl sm:text-5xl tracking-tight select-none pr-1">
          {PROFILE.firstName}
        </span>

        <p className="font-mono text-xs text-[#64748b]">
          © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#1d4ed8] hover:text-[#0f766e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
