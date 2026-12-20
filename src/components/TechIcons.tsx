import React from 'react';

export function BrandHexIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2.5L24 8.25V19.75L14 25.5L4 19.75V8.25L14 2.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <text
        x="14"
        y="17.8"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        JS
      </text>
    </svg>
  );
}

export function SkillIcon({ id }: { id: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path fill="#3776AB" d="M23.8 6c-6.8 0-6.4 3-6.4 3l.01 3.1h6.5v1H14.8S10 12.6 10 19.4c0 6.8 4.2 6.5 4.2 6.5h2.5v-3.1s-.1-4.2 4.1-4.2h7.1s4 .1 4-3.9V9.9S32.5 6 23.8 6zm-3.9 2.3c.7 0 1.3.6 1.3 1.3s-.6 1.3-1.3 1.3-1.3-.6-1.3-1.3.6-1.3 1.3-1.3z" />
          <path fill="#FFD43B" d="M24.2 42c6.8 0 6.4-3 6.4-3l-.01-3.1h-6.5v-1h9.1S38 35.4 38 28.6c0-6.8-4.2-6.5-4.2-6.5h-2.5v3.1s.1 4.2-4.1 4.2h-7.1s-4-.1-4 3.9v4.8S15.5 42 24.2 42zm3.9-2.3c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3z" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <polygon points="24,6 40,15 24,24 8,15" fill="#4DABCF" />
          <polygon points="8,15 24,24 24,42 8,33" fill="#4D77CF" />
          <polygon points="40,15 24,24 24,42 40,33" fill="#2A4D8F" />
          <path d="M18 33V21l9 13V22" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="13" y="8" width="4.5" height="10" rx="1" fill="#8B7CE8" />
          <rect x="13" y="21" width="4.5" height="5" rx="1" fill="#FFCB05" />
          <rect x="13" y="29" width="4.5" height="11" rx="1" fill="#8B7CE8" />
          <rect x="21.5" y="12" width="4.5" height="24" rx="1" fill="#C4B5FD" />
          <rect x="30" y="8" width="4.5" height="11" rx="1" fill="#8B7CE8" />
          <rect x="30" y="22" width="4.5" height="5" rx="1" fill="#E70488" />
          <rect x="30" y="30" width="4.5" height="10" rx="1" fill="#8B7CE8" />
        </svg>
      );
    case 'matplotlib':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="28" width="6" height="11" rx="1.2" fill="#38BDF8" />
          <rect x="17" y="24" width="6" height="15" rx="1.2" fill="#818CF8" />
          <rect x="25" y="20" width="6" height="19" rx="1.2" fill="#34D399" />
          <rect x="33" y="15" width="6" height="24" rx="1.2" fill="#22D3EE" />
          <path d="M11 20L20 14L28 17L37 9" stroke="#F472B6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="11" cy="20" r="2.2" fill="#FDE047" />
          <circle cx="20" cy="14" r="2.2" fill="#FDE047" />
          <circle cx="28" cy="17" r="2.2" fill="#FDE047" />
          <circle cx="37" cy="9" r="2.2" fill="#FDE047" />
        </svg>
      );
    case 'seaborn':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="9" width="30" height="30" rx="6" fill="#E0F2FE" />
          <path d="M12 32C17 30 18 18 24 22C29 25 31 13 36 16V35H12V32Z" fill="#0284C7" fillOpacity="0.65" />
          <path d="M12 32C17 30 18 18 24 22C29 25 31 13 36 16" stroke="#0369A1" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'jupyter':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M10 19C14 11 34 11 38 19" stroke="#F37626" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M10 29C14 37 34 37 38 29" stroke="#F37626" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <circle cx="14" cy="11" r="2.6" fill="#9CA3AF" />
          <circle cx="34" cy="10" r="3" fill="#6B7280" />
          <circle cx="13" cy="36" r="3" fill="#9CA3AF" />
        </svg>
      );
    case 'colab':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M18 33a9 9 0 1 1 6.3-15.4" stroke="#F9AB00" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M30 15a9 9 0 1 1-6.3 15.4" stroke="#E37400" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="24" r="3" fill="#F9AB00" />
          <circle cx="30" cy="24" r="3" fill="#E37400" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <ellipse cx="24" cy="12" rx="13" ry="5" fill="#C4B5FD" />
          <path d="M11 12v24c0 2.8 5.8 5 13 5s13-2.2 13-5V12c0 2.8-5.8 5-13 5s-13-2.2-13-5z" fill="#8B5CF6" />
          <text x="24" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">SQL</text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M24 6C24 6 35 16.5 35 28C35 35.2 29.8 40 25 41.5L24 44L23 41.5C18.2 40 13 35.2 13 28C13 16.5 24 6 24 6Z" fill="#47A248" />
          <path d="M24 9V41" stroke="#E2F4E3" strokeWidth="1.8" strokeOpacity="0.65" />
          <path d="M24 6C24 6 35 16.5 35 28C35 35.2 29.8 40 25 41.5V9Z" fill="#3F8F40" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <text x="24" y="24" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">My</text>
          <text x="24" y="36" textAnchor="middle" fill="#F59E0B" fontSize="13" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">SQL</text>
          <path d="M12 13C19 8 29 8 36 13" stroke="#38BDF8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="9" width="30" height="30" rx="5" fill="#F2C811" />
          <rect x="16" y="25" width="4.2" height="9" rx="1" fill="#1E1B4B" />
          <rect x="22.4" y="20" width="4.2" height="14" rx="1" fill="#1E1B4B" />
          <rect x="28.8" y="15" width="4.2" height="19" rx="1" fill="#1E1B4B" />
        </svg>
      );
    case 'tableau':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <g strokeWidth="3" strokeLinecap="round">
            <path d="M24 9v10M19 14h10" stroke="#E97627" />
            <path d="M24 29v10M19 34h10" stroke="#4E79A7" />
            <path d="M9 24h10M14 19v10" stroke="#F28E2B" />
            <path d="M29 24h10M34 19v10" stroke="#E15759" />
            <path d="M24 20v8M20 24h8" stroke="#76B7B2" strokeWidth="2.4" />
          </g>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
          <ellipse cx="24" cy="24" rx="16" ry="6.4" stroke="#61DAFB" strokeWidth="2.2" fill="none" />
          <ellipse cx="24" cy="24" rx="16" ry="6.4" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2.2" fill="none" />
          <ellipse cx="24" cy="24" rx="16" ry="6.4" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2.2" fill="none" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <polygon points="24,6 39,14.5 39,33.5 24,42 9,33.5 9,14.5" fill="#14532D" stroke="#4ADE80" strokeWidth="2" />
          <text x="24" y="28" textAnchor="middle" fill="#86EFAC" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">node</text>
        </svg>
      );
    default:
      return null;
  }
}

export function SocialGlyph({ id, className = 'w-4 h-4' }: { id: string; className?: string }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.5 17.5V10.5H6V17.5H8.5M7.25 9.3A1.45 1.45 0 1 0 7.25 6.4A1.45 1.45 0 0 0 7.25 9.3M18 17.5V13.6C18 11.5 16.9 10.3 15.1 10.3C13.7 10.3 13 11.1 12.6 11.7V10.5H10.2V17.5H12.7V13.9C12.7 12.9 13.2 12.3 14.1 12.3C14.9 12.3 15.5 12.8 15.5 13.9V17.5H18Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.72.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.48 2.43a1.1 1.1 0 0 0-1.56 0L4.47 9.88a4.8 4.8 0 0 0 0 6.79l3.36 3.36a4.8 4.8 0 0 0 6.79 0l2.8-2.8a1.1 1.1 0 1 0-1.56-1.56l-2.8 2.8a2.6 2.6 0 0 1-3.68 0L6.02 15.11a2.6 2.6 0 0 1 0-3.68l5.89-5.89 3.94 3.94a1.1 1.1 0 0 0 1.56-1.56l-3.93-5.49zM11.6 12.4a1.1 1.1 0 0 0 0 2.2h8.1a1.1 1.1 0 1 0 0-2.2h-8.1z" />
        </svg>
      );
    case 'geeksforgeeks':
      return (
        <span className="font-mono text-[11px] font-bold tracking-tighter leading-none">
          GG
        </span>
      );
    case 'hackerrank':
      return (
        <span className="font-mono text-[11px] font-bold tracking-tighter leading-none">
          HR
        </span>
      );
    case 'codechef':
      return (
        <span className="font-mono text-[11px] font-bold tracking-tighter leading-none">
          CC
        </span>
      );
    default:
      return null;
  }
}
