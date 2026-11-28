import { siteConfig } from '../../config/site';

interface ThumbcodeLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-12 w-12',
};

export function ThumbcodeLogo({
  showWordmark = true,
  size = 'md',
  className = '',
}: ThumbcodeLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={siteConfig.logos.icon}
        alt="Thumbcode purple fingerprint and code symbol logo"
        className={`${sizeMap[size]} shrink-0 rounded-xl object-cover`}
        width={40}
        height={40}
      />
      {showWordmark && (
        <span className="font-display text-xl font-bold tracking-tight text-[#F5F5F5]">
          thumbcode<span className="text-[#A855F7]">.</span>
        </span>
      )}
    </span>
  );
}
