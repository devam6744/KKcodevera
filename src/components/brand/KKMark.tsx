interface KKMarkProps {
  variant?: 'default' | 'on-dark';
  className?: string;
}

export function KKMark({ variant = 'default', className = 'w-11 h-[40.48px]' }: KKMarkProps) {
  const rightStroke = variant === 'on-dark' ? '#FFFFFF' : '#073A78';

  return (
    <svg
      viewBox="0 0 400 368"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M56 40V328M56 196L208 44M100 168L208 324"
        stroke="#8DBB26"
        strokeWidth="68"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M356 56L240 184L356 316"
        stroke={rightStroke}
        strokeWidth="68"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KKLogoWordmark({
  variant = 'default',
  showText = true,
}: {
  variant?: 'default' | 'on-dark';
  showText?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-3">
      <KKMark variant={variant} className="w-11 h-[40.48px] shrink-0" />
      {showText && (
        <span className="font-heading font-bold text-[22px] leading-[1.5] whitespace-nowrap">
          <span className={variant === 'on-dark' ? 'text-[#B7DB62]' : 'text-[#3F6609]'}>KK</span>
          <span className={variant === 'on-dark' ? 'text-white' : 'text-[#073A78]'}>
            {' '}
            CodeVera
          </span>
        </span>
      )}
    </span>
  );
}
