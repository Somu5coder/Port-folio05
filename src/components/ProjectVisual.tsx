import { type ProjectId } from '../data/portfolioData';

interface ProjectVisualProps {
  id: ProjectId;
}

export function ProjectVisual({ id }: ProjectVisualProps) {
  if (id === 'codeface') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/11] w-full rounded-2xl border border-[#cdd8ea] bg-[#f2f5fa] overflow-hidden flex items-center justify-center p-6 sm:p-8"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(65% 60% at 30% 25%, rgba(29, 78, 216, 0.12), transparent 70%)',
          }}
        />
        <div className="relative w-full max-w-[330px] h-[215px]">
          <div className="absolute inset-x-6 top-0 bottom-6 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] -rotate-6" />
          <div className="absolute inset-x-3 top-2 bottom-4 rounded-xl border border-[#93c5fd] bg-white rotate-3" />
          <div className="relative h-full rounded-xl border border-[#1d4ed8]/25 bg-white p-5 flex flex-col justify-between overflow-hidden shadow-[0_24px_50px_-28px_rgba(29,78,216,0.3)]">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#64748b]">
              <span>session.php · PDO</span>
              <span className="text-[#1d4ed8] font-semibold">pair mode</span>
            </div>
            <div className="space-y-2.5 my-auto">
              <div className="h-2 w-4/5 rounded-full bg-[#bfdbfe]" />
              <div className="h-2 w-3/5 rounded-full bg-[#1d4ed8]" />
              <div className="h-2 w-11/12 rounded-full bg-[#e2e8f0]" />
              <div className="h-2 w-2/3 rounded-full bg-[#0d9488]" />
              <div className="h-2 w-3/4 rounded-full bg-[#cbd5e1]" />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 font-mono text-[10px] text-[#475569]">
              <span>SQLite / MySQL</span>
              <span className="text-[#1d4ed8] font-semibold">Zero Frameworks</span>
            </div>
            <div className="animate-scan-line absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#1d4ed8]/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'frame6') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/11] w-full rounded-2xl border border-[#e8d5b7] bg-[#fbf6ee] overflow-hidden flex items-center justify-center p-4"
      >
        <svg viewBox="0 0 420 280" className="w-full h-full">
          <g stroke="rgba(180,83,9,0.1)">
            <path d="M0 56h420M0 112h420M0 168h420M0 224h420M70 0v280M140 0v280M210 0v280M280 0v280M350 0v280" />
          </g>
          <text
            x="28"
            y="38"
            fill="#b45309"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.2"
          >
            STORYBOARD · TIMELINE · EXPORT
          </text>
          <rect x="28" y="64" width="110" height="72" rx="10" fill="#ffffff" stroke="rgba(180,83,9,0.38)" />
          <text x="83" y="104" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Scene 01
          </text>
          <rect x="155" y="64" width="110" height="72" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="1.4" />
          <text x="210" y="104" textAnchor="middle" fill="#92400e" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Scene 02
          </text>
          <rect x="282" y="64" width="110" height="72" rx="10" fill="#b45309" />
          <text x="337" y="104" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Export
          </text>
          <path d="M138 100h17M265 100h17" stroke="#d97706" strokeWidth="1.6" />
          <rect x="28" y="168" width="364" height="68" rx="10" fill="#ffffff" stroke="rgba(180,83,9,0.22)" />
          <rect x="44" y="184" width="128" height="12" rx="6" fill="#d97706" />
          <rect x="180" y="184" width="96" height="12" rx="6" fill="#fbbf24" />
          <rect x="284" y="184" width="92" height="12" rx="6" fill="#92400e" />
          <rect x="44" y="208" width="210" height="10" rx="5" fill="#fde68a" />
          <rect x="262" y="208" width="114" height="10" rx="5" fill="#0f766e" />
          <line x1="150" y1="158" x2="150" y2="246" stroke="#b45309" strokeWidth="1.8">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 210 0; 0 0"
              dur="6.5s"
              repeatCount="indefinite"
            />
          </line>
        </svg>
      </div>
    );
  }

  if (id === 'reciperadar') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/11] w-full rounded-2xl border border-[#c2e0dc] bg-[#f0f8f7] overflow-hidden flex items-center justify-center p-4"
      >
        <svg viewBox="0 0 420 280" className="w-full h-full">
          <circle cx="210" cy="145" r="98" fill="none" stroke="rgba(13,148,136,0.24)" strokeDasharray="4 6" />
          <circle cx="210" cy="145" r="66" fill="none" stroke="rgba(13,148,136,0.45)" />
          <text
            x="28"
            y="38"
            fill="#0f766e"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.2"
          >
            FLUTTER · MEALDB · OFFLINE
          </text>
          <g transform="translate(174 103)">
            <rect x="0" y="0" width="72" height="86" rx="10" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
            <line x1="36" y1="6" x2="36" y2="80" stroke="rgba(13,148,136,0.25)" />
            <line x1="12" y1="24" x2="28" y2="24" stroke="#0f766e" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="12" y1="36" x2="26" y2="36" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="44" y1="24" x2="60" y2="24" stroke="#0f766e" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="44" y1="36" x2="58" y2="36" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="20" cy="58" r="7" fill="#0d9488" />
            <circle cx="52" cy="58" r="7" fill="#d97706" />
          </g>
          <g>
            <circle cx="112" cy="145" r="4.5" fill="#0f766e" />
            <text x="98" y="149" textAnchor="end" fill="#334155" fontSize="10" fontFamily="JetBrains Mono, monospace">
              3D Book
            </text>
            <circle cx="308" cy="145" r="4.5" fill="#1d4ed8" />
            <text x="320" y="149" fill="#334155" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Planner
            </text>
            <circle cx="210" cy="47" r="4.5" fill="#0d9488" />
            <text x="210" y="34" textAnchor="middle" fill="#0f766e" fontSize="10" fontFamily="JetBrains Mono, monospace">
              OTP Auth
            </text>
            <circle cx="210" cy="243" r="4.5" fill="#d97706" />
            <text x="210" y="262" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Calories · Dark Mode
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/11] w-full rounded-2xl border border-[#d0d4ee] bg-[#f3f4fb] overflow-hidden flex items-center justify-center p-4"
    >
      <svg viewBox="0 0 420 280" className="w-full h-full">
        <g stroke="rgba(67,56,202,0.09)">
          <path d="M0 56h420M0 112h420M0 168h420M0 224h420M70 0v280M140 0v280M210 0v280M280 0v280M350 0v280" />
        </g>
        <text
          x="28"
          y="38"
          fill="#4338ca"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.2"
        >
          STOCK · SUPPLIERS · ORDERS
        </text>
        <path d="M30 148H82" stroke="rgba(67,56,202,0.38)" strokeWidth="1.5" />
        <path d="M182 148 C 224 148, 224 92, 266 92" stroke="#4338ca" strokeWidth="1.8" fill="none" />
        <path d="M182 148 C 224 148, 224 204, 266 204" stroke="rgba(13,148,136,0.55)" strokeWidth="1.6" fill="none" />
        <rect x="82" y="126" width="100" height="44" rx="22" fill="#ffffff" stroke="rgba(67,56,202,0.45)" />
        <text x="132" y="152" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="JetBrains Mono, monospace">
          inventory
        </text>
        <rect x="266" y="70" width="118" height="44" rx="22" fill="#4338ca" />
        <text x="325" y="96" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          suppliers
        </text>
        <rect x="266" y="182" width="118" height="44" rx="22" fill="#ffffff" stroke="#0d9488" strokeWidth="1.4" />
        <text x="325" y="208" textAnchor="middle" fill="#0f766e" fontSize="11" fontFamily="JetBrains Mono, monospace">
          fulfillment
        </text>
        <circle r="4.5" fill="#1d4ed8">
          <animateMotion
            dur="3.4s"
            repeatCount="indefinite"
            path="M30 148 H 182 C 224 148, 224 92, 266 92 H 325"
          />
        </circle>
      </svg>
    </div>
  );
}
