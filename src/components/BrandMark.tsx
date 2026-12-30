interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 28, className = '' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="16" height="16" fill="#182C25" />
      <rect x="1" y="1" width="14" height="1" fill="#166D45" />
      <rect x="0.5" y="0.5" width="15" height="15" fill="none" stroke="#182C25" strokeWidth="1" />
      <rect x="4" y="3" width="2" height="10" fill="#FAF7EC" />
      <rect x="6" y="3" width="3" height="2" fill="#FAF7EC" />
      <rect x="6" y="7" width="3" height="2" fill="#FAF7EC" />
      <rect x="6" y="11" width="3" height="2" fill="#FAF7EC" />
      <rect x="9" y="5" width="1" height="2" fill="#FAF7EC" />
      <rect x="9" y="9" width="1" height="2" fill="#FAF7EC" />
      <rect x="11" y="11" width="2" height="2" fill="#F2B705" />
      <rect x="12" y="3" width="1" height="1" fill="#E0434B" />
    </svg>
  );
}
