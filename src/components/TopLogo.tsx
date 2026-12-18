interface TopLogoProps {
  inverted?: boolean;
  className?: string;
}

export function TopLogo({ inverted = false, className = '' }: TopLogoProps) {
  const strokeColor = inverted ? '#FAF8F4' : '#163A2E';
  const accentColor = inverted ? '#C89B3C' : '#D26628';
  const textColor = inverted ? 'text-[#FAF8F4]' : 'text-[#163A2E]';
  const subColor = inverted ? 'text-[#FAF8F4]/70' : 'text-[#525C57]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer grounded seed/shield ring */}
        <circle cx="20" cy="20" r="18.5" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="1.2" />
        {/* Stylized Acacia / Olive Canopy */}
        <path
          d="M8.5 18.5C11 12.2 15.6 10 20 10C24.4 10 29 12.2 31.5 18.5"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12.5 21C14.5 16.4 17.2 14.8 20 14.8C22.8 14.8 25.5 16.4 27.5 21"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Trunk & Peaceful Branches */}
        <path
          d="M20 31V15.5M20 22.5L15 18.2M20 21.5L25 17.5"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Seed / Dawn accent */}
        <circle cx="20" cy="7.5" r="2" fill={accentColor} />
        {/* Grounded earth arc */}
        <path
          d="M13 31.5C15.5 30.2 24.5 30.2 27 31.5"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <span className={`font-editorial block text-lg font-semibold tracking-tight ${textColor}`}>
          TOP Africa
        </span>
        <span className={`block text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5 ${subColor}`}>
          Trees of Peace
        </span>
      </div>
    </div>
  );
}
