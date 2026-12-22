import { useSiteContent } from '../data/contentStore';

interface TopLogoProps {
  inverted?: boolean;
  className?: string;
}

export function TopLogo({ inverted = false, className = '' }: TopLogoProps) {
  const { content } = useSiteContent();
  const titleColor = inverted ? 'text-[#FAF8F4]' : 'text-[#163A2E]';
  const subColor = inverted ? 'text-[#FAF8F4]/78' : 'text-[#525C57]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-colors duration-300 ${
          inverted ? 'bg-[#FAF8F4]/95 p-1 shadow-xs' : 'bg-transparent'
        }`}
      >
        <img
          src={content.meta.logoSrc}
          alt={`${content.meta.brandName} Official Logo`}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <span
          className={`font-editorial block text-lg sm:text-[1.15rem] font-normal tracking-tight transition-colors duration-300 ${titleColor}`}
        >
          {content.meta.brandName}
        </span>
        <span
          className={`block text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5 transition-colors duration-300 ${subColor}`}
        >
          {content.meta.location} • Est. {content.meta.establishedYear}
        </span>
      </div>
    </div>
  );
}
