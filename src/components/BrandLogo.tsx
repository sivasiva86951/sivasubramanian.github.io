interface BrandLogoProps {
  className?: string;
  showText?: boolean;
}

export function BrandLogo({ className = '', showText = true }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="w-9 h-9 shrink-0 drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="navStGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="navStStroke" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="#020617"
          stroke="url(#navStStroke)"
          strokeWidth="2.5"
        />
        <path
          d="M17 22L10 32L17 42"
          stroke="#818cf8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M47 22L54 32L47 42"
          stroke="#a78bfa"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="32"
          y="38.5"
          textAnchor="middle"
          fontFamily="Outfit, system-ui, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="-0.5"
          fill="url(#navStGrad)"
        >
          ST
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            Sivasubramanian<span className="text-indigo-500 dark:text-indigo-400">.</span>
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-violet-600 dark:text-violet-400/90 mt-0.5">
            Freelance Dev
          </span>
        </div>
      )}
    </div>
  );
}
