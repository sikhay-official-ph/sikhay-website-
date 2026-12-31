interface PatternProps {
  className?: string;
  opacity?: number;
  strokeColor?: string;
  idSuffix: string;
}

/**
 * Yakan (bunga sama) inspired diamond lattice SVG overlay.
 * Renders razor-sharp at any resolution with zero external image requests.
 */
export function YakanLatticeOverlay({
  className = "",
  opacity = 0.05,
  strokeColor = "#8B1E24",
  idSuffix,
}: PatternProps) {
  const patternId = `yakan-lattice-${idSuffix}`;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="88"
          height="88"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M44 4 L84 44 L44 84 L4 44 Z"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.9"
          />
          <path
            d="M44 18 L70 44 L44 70 L18 44 Z"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.7"
          />
          <path
            d="M44 34 L54 44 L44 54 L34 44 Z"
            fill={strokeColor}
            fillOpacity="0.22"
          />
          <path
            d="M0 0 L12 12 M88 0 L76 12 M0 88 L12 76 M88 88 L76 76"
            stroke={strokeColor}
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Delicate geometric diamond glyph echoing traditional handloom motifs.
 */
export function DiamondGlyph({
  className = "w-2.5 h-2.5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
    >
      <path
        d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path d="M8 5.2L10.8 8L8 10.8L5.2 8L8 5.2Z" fill={color} />
    </svg>
  );
}

/**
 * Subtle Inabel-inspired hairline divider between editorial sections.
 */
export function InabelDivider({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const line = tone === "dark" ? "rgba(212, 180, 116, 0.28)" : "rgba(139, 30, 36, 0.22)";
  const accent = tone === "dark" ? "#D4B474" : "#8B1E24";
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 w-full ${className}`}
    >
      <div className="h-px flex-1" style={{ backgroundColor: line }} />
      <svg viewBox="0 0 64 16" className="w-16 h-4 shrink-0" fill="none">
        <path d="M2 8L10 2L18 8L10 14L2 8Z" stroke={accent} strokeWidth="0.9" strokeOpacity="0.55" />
        <path d="M24 8L32 1L40 8L32 15L24 8Z" stroke={accent} strokeWidth="1" />
        <path d="M29 8L32 5L35 8L32 11L29 8Z" fill={accent} />
        <path d="M46 8L54 2L62 8L54 14L46 8Z" stroke={accent} strokeWidth="0.9" strokeOpacity="0.55" />
      </svg>
      <div className="h-px flex-1" style={{ backgroundColor: line }} />
    </div>
  );
}

/**
 * Crisp repeating T'nalak / Yakan geometric border along the top edge of the footer.
 */
export function TnalakFooterBorder() {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-[#1E0B0C]">
      <svg
        width="100%"
        height="18"
        className="block"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="tnalak-footer-trim"
            width="64"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="1" x2="64" y2="1" stroke="#B8924A" strokeWidth="1" strokeOpacity="0.5" />
            <path
              d="M0 16 L16 4 L32 16 L48 4 L64 16"
              fill="none"
              stroke="#B8924A"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <path
              d="M16 9 L20 13 L16 17 L12 13 Z"
              fill="#8B1E24"
              fillOpacity="0.9"
            />
            <path
              d="M48 9 L52 13 L48 17 L44 13 Z"
              fill="#B8924A"
              fillOpacity="0.55"
            />
            <circle cx="32" cy="6" r="1.2" fill="#D4B474" fillOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="18" fill="url(#tnalak-footer-trim)" />
      </svg>
    </div>
  );
}
