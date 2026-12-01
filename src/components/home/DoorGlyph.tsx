import type { DoorSlug } from "@/content/doors";

/** Small looping drawings, stepped like hand-drawn animation, one per buyer. */
export function DoorGlyph({ slug }: { slug: DoorSlug }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 140" className="glyph h-auto w-full" aria-hidden>
      {slug === "explainer-videos" && (
        <g {...common}>
          <rect x="14" y="46" width="46" height="46" rx="6" />
          <circle cx="100" cy="69" r="24" />
          <path d="M150 92 L172 48 L194 92 Z" />
          <path className="draw" style={{ ["--len" as string]: "60" }} d="M62 69 H74" />
          <path className="draw" style={{ ["--len" as string]: "60" }} d="M126 69 H146" />
          <circle className="travel" r="6" fill="currentColor" stroke="none" style={{ offsetPath: 'path("M37 30 H172")' }} />
        </g>
      )}
      {slug === "agency-partners" && (
        <g {...common}>
          <rect className="shuffle" style={{ ["--dx" as string]: "-12px", ["--dy" as string]: "8px", ["--dr" as string]: "-5deg" }} x="46" y="30" width="96" height="66" rx="4" />
          <rect className="shuffle" style={{ ["--dx" as string]: "6px", ["--dy" as string]: "-4px", ["--dr" as string]: "3deg", animationDelay: "-0.8s" }} x="54" y="38" width="96" height="66" rx="4" />
          <rect className="shuffle" style={{ ["--dx" as string]: "14px", ["--dy" as string]: "-10px", ["--dr" as string]: "6deg", animationDelay: "-1.6s" }} x="62" y="46" width="96" height="66" rx="4" fill="currentColor" fillOpacity="0.18" />
          <circle cx="74" cy="56" r="3" fill="currentColor" stroke="none" />
          <circle cx="146" cy="56" r="3" fill="currentColor" stroke="none" />
        </g>
      )}
      {slug === "industrial-3d-animation" && (
        <g {...common}>
          <path d="M10 70 H190" strokeDasharray="2 12" />
          <ellipse className="spread" style={{ ["--sx" as string]: "-44px" }} cx="100" cy="70" rx="16" ry="44" />
          <ellipse className="spread" style={{ ["--sx" as string]: "-16px" }} cx="100" cy="70" rx="12" ry="32" fill="currentColor" fillOpacity="0.18" />
          <ellipse className="spread" style={{ ["--sx" as string]: "16px" }} cx="100" cy="70" rx="9" ry="22" />
          <ellipse className="spread" style={{ ["--sx" as string]: "46px" }} cx="100" cy="70" rx="14" ry="38" />
        </g>
      )}
      {slug === "legal-animation" && (
        <g {...common}>
          <path d="M16 96 H184" />
          <path d="M100 14 V126" />
          <path className="draw" style={{ ["--len" as string]: "180" }} d="M20 110 C 70 108, 96 100, 100 70" strokeDasharray="none" />
          <rect className="travel" x="-12" y="-7" width="24" height="14" rx="3" fill="currentColor" stroke="none" style={{ offsetPath: 'path("M20 96 H100")', offsetRotate: "auto" }} />
          <rect className="travel" x="-12" y="-7" width="24" height="14" rx="3" style={{ offsetPath: 'path("M100 20 V96")', offsetRotate: "auto" }} />
          <path d="M30 124 v8 M60 124 v8 M90 124 v8 M120 124 v8 M150 124 v8" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}
