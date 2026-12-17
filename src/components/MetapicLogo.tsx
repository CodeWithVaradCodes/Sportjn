interface MetapicLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function MetapicLogo({
  className = 'h-[26px] w-auto object-contain',
  variant = 'light',
}: MetapicLogoProps) {
  const src =
    variant === 'dark' ? '/mp/sportin-logo.png' : '/mp/sportin-logo-light.png';

  return (
    <img
      src={src}
      alt="SportIN Sweden"
      className={className}
      decoding="async"
    />
  );
}
