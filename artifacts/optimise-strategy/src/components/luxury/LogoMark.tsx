interface LogoMarkProps {
  size?: 'default' | 'large';
  className?: string;
  alwaysDark?: boolean;
}

export function LogoMark({ size = 'default', className = '', alwaysDark = false }: LogoMarkProps) {
  const filterClass = alwaysDark ? 'logo-img-dark' : 'logo-img';
  const heightPx = size === 'large' ? 72 : 52;
  const minWidthPx = Math.round(heightPx * 1.5);
  return (
    <img
      src="/images/logo-optimise.png"
      alt="OPTIMISE Strategy"
      style={{
        height: heightPx,
        minWidth: minWidthPx,
        width: 'auto',
        display: 'block',
        flexShrink: 0,
      }}
      className={`${filterClass} ${className}`}
      draggable={false}
    />
  );
}
