interface LogoMarkProps {
  size?: 'default' | 'large';
  className?: string;
}

export function LogoMark({ size = 'default', className = '' }: LogoMarkProps) {
  const dimensions = size === 'large' ? 80 : 48;

  return (
    <svg
      width={dimensions}
      height={dimensions}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="OPTIMISE Strategy"
    >
      <circle
        className="logo-gold-circle"
        cx="24"
        cy="24"
        r="23"
        stroke="#B5892E"
        strokeWidth="1.5"
        fill="none"
      />
      <line
        x1="12"
        y1="24"
        x2="36"
        y2="24"
        stroke="#B5892E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
