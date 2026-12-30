interface PixelMascotProps {
  variant?: 'full' | 'avatar';
  className?: string;
}

/**
 * Standalone transparent-background 8-bit PC Warrior character sprites (zero frame, zero photo).
 * Hyrule Quest palette: emerald cap & tunic, Triforce gold trim, Zora aqua visor & code-blade,
 * deep pine outlines, and ruby crest accent.
 */
export function PixelMascot({ variant = 'full', className = '' }: PixelMascotProps) {
  if (variant === 'avatar') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        {/* Emerald pointed hero cap */}
        <rect x="1" y="4" width="2" height="2" fill="#182C25" />
        <rect x="2" y="5" width="2" height="1" fill="#166D45" />
        <rect x="4" y="2" width="8" height="1" fill="#182C25" />
        <rect x="3" y="3" width="10" height="3" fill="#166D45" />
        <rect x="3" y="3" width="1" height="2" fill="#182C25" />
        <rect x="12" y="3" width="1" height="2" fill="#182C25" />
        {/* Gold cap trim */}
        <rect x="4" y="5" width="8" height="1" fill="#F2B705" />

        {/* Head & ears */}
        <rect x="3" y="6" width="1" height="5" fill="#182C25" />
        <rect x="12" y="6" width="1" height="5" fill="#182C25" />
        <rect x="4" y="6" width="8" height="5" fill="#F3C69F" />
        <rect x="4" y="6" width="2" height="1" fill="#5A3E2B" />
        <rect x="10" y="6" width="2" height="1" fill="#5A3E2B" />
        <rect x="2" y="7" width="1" height="2" fill="#F3C69F" />
        <rect x="13" y="7" width="1" height="2" fill="#F3C69F" />

        {/* Sleek aqua HUD visor */}
        <rect x="4" y="7" width="8" height="2" fill="#182C25" />
        <rect x="5" y="7" width="2" height="1" fill="#7CE8E1" />
        <rect x="9" y="7" width="2" height="1" fill="#7CE8E1" />
        <rect x="7" y="8" width="2" height="1" fill="#7CE8E1" />

        {/* Smile */}
        <rect x="7" y="10" width="2" height="1" fill="#182C25" />

        {/* Emerald tunic shoulders & gold clasp */}
        <rect x="2" y="11" width="12" height="4" fill="#166D45" />
        <rect x="2" y="11" width="12" height="1" fill="#182C25" />
        <rect x="1" y="12" width="1" height="3" fill="#182C25" />
        <rect x="14" y="12" width="1" height="3" fill="#182C25" />
        <rect x="3" y="15" width="10" height="1" fill="#182C25" />
        <rect x="6" y="11" width="4" height="2" fill="#FAF7EC" />
        <rect x="7" y="12" width="2" height="2" fill="#F2B705" />
        <rect x="4" y="12" width="1" height="1" fill="#5A3E2B" />
        <rect x="5" y="13" width="1" height="1" fill="#5A3E2B" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Standalone 8-bit PC Warrior character with emerald cap, aqua HUD visor, Hylian shield, and pixel code-blade"
    >
      {/* Floating code-blade (right hand) */}
      <rect x="20" y="3" width="1" height="9" fill="#7CE8E1" />
      <rect x="21" y="2" width="1" height="10" fill="#FFFFFF" />
      <rect x="19" y="3" width="1" height="9" fill="#182C25" />
      <rect x="22" y="3" width="1" height="9" fill="#182C25" />
      <rect x="20" y="2" width="1" height="1" fill="#182C25" />
      <rect x="21" y="1" width="1" height="1" fill="#182C25" />
      <rect x="18" y="12" width="5" height="1" fill="#F2B705" />
      <rect x="20" y="13" width="2" height="2" fill="#182C25" />
      <rect x="20" y="15" width="2" height="1" fill="#E0434B" />

      {/* Pointed emerald hero cap */}
      <rect x="4" y="5" width="3" height="2" fill="#166D45" />
      <rect x="3" y="6" width="1" height="2" fill="#182C25" />
      <rect x="4" y="4" width="3" height="1" fill="#182C25" />
      <rect x="7" y="2" width="9" height="1" fill="#182C25" />
      <rect x="7" y="3" width="9" height="4" fill="#166D45" />
      <rect x="6" y="3" width="1" height="4" fill="#182C25" />
      <rect x="16" y="3" width="1" height="4" fill="#182C25" />
      {/* Gold headband */}
      <rect x="7" y="6" width="9" height="1" fill="#F2B705" />

      {/* Head & pointed ears */}
      <rect x="7" y="7" width="9" height="5" fill="#F3C69F" />
      <rect x="6" y="7" width="1" height="5" fill="#182C25" />
      <rect x="16" y="7" width="1" height="5" fill="#182C25" />
      <rect x="5" y="8" width="1" height="2" fill="#F3C69F" />
      <rect x="17" y="8" width="1" height="2" fill="#F3C69F" />
      {/* Hair tufts */}
      <rect x="7" y="7" width="2" height="1" fill="#5A3E2B" />
      <rect x="14" y="7" width="2" height="1" fill="#5A3E2B" />
      {/* Aqua HUD visor */}
      <rect x="8" y="8" width="8" height="2" fill="#182C25" />
      <rect x="9" y="8" width="2" height="1" fill="#7CE8E1" />
      <rect x="13" y="8" width="2" height="1" fill="#7CE8E1" />
      <rect x="11" y="9" width="2" height="1" fill="#7CE8E1" />
      {/* Confident smirk */}
      <rect x="11" y="11" width="2" height="1" fill="#182C25" />

      {/* Emerald warrior tunic */}
      <rect x="7" y="12" width="9" height="6" fill="#166D45" />
      <rect x="7" y="12" width="9" height="1" fill="#182C25" />
      <rect x="6" y="12" width="1" height="6" fill="#182C25" />
      <rect x="16" y="12" width="1" height="6" fill="#182C25" />
      {/* Tunic collar */}
      <rect x="10" y="12" width="3" height="2" fill="#FAF7EC" />
      {/* Diagonal leather strap */}
      <rect x="8" y="13" width="1" height="1" fill="#5A3E2B" />
      <rect x="9" y="14" width="1" height="1" fill="#5A3E2B" />
      <rect x="10" y="15" width="1" height="1" fill="#5A3E2B" />
      {/* Belt & gold buckle */}
      <rect x="7" y="16" width="9" height="1" fill="#182C25" />
      <rect x="11" y="16" width="2" height="1" fill="#F2B705" />

      {/* Right arm reaching to sword hilt */}
      <rect x="17" y="13" width="2" height="2" fill="#166D45" />
      <rect x="19" y="13" width="1" height="2" fill="#F3C69F" />

      {/* Hylian crest shield (left side) */}
      <rect x="2" y="12" width="5" height="5" fill="#166D45" />
      <rect x="3" y="17" width="3" height="1" fill="#166D45" />
      <rect x="1" y="12" width="1" height="5" fill="#182C25" />
      <rect x="7" y="12" width="1" height="5" fill="#182C25" />
      <rect x="2" y="11" width="5" height="1" fill="#182C25" />
      <rect x="2" y="17" width="1" height="1" fill="#182C25" />
      <rect x="6" y="17" width="1" height="1" fill="#182C25" />
      <rect x="3" y="18" width="3" height="1" fill="#182C25" />
      <rect x="4" y="13" width="1" height="1" fill="#F2B705" />
      <rect x="3" y="14" width="3" height="1" fill="#F2B705" />
      <rect x="4" y="15" width="1" height="1" fill="#E0434B" />

      {/* Tunic skirt & dark pine boots */}
      <rect x="7" y="18" width="9" height="2" fill="#166D45" />
      <rect x="7" y="18" width="1" height="2" fill="#182C25" />
      <rect x="15" y="18" width="1" height="2" fill="#182C25" />
      <rect x="8" y="20" width="3" height="2" fill="#5A3E2B" />
      <rect x="12" y="20" width="3" height="2" fill="#5A3E2B" />
      <rect x="7" y="22" width="4" height="1" fill="#182C25" />
      <rect x="12" y="22" width="4" height="1" fill="#182C25" />
    </svg>
  );
}
