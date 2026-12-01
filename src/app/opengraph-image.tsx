import { ImageResponse } from "next/og";
import { buildFronds, FROND_HEX, frondSvgPath } from "@/lib/fronds";

export const alt = "Keach Studio: an animation studio in Houston";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The image shown when a page is shared: the palm burst and the studio's name. */
export default function Image() {
  const fronds = buildFronds();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#f1f5f7", padding: "0 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", color: "#0c1022", width: 640 }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Keach Studio</div>
          <div style={{ fontSize: 40, marginTop: 24, maxWidth: 560, lineHeight: 1.25 }}>An animation studio for things that need explaining</div>
          <div style={{ fontSize: 26, marginTop: 28, opacity: 0.75 }}>2D, 3D, motion graphics and cel animation, in Houston</div>
        </div>
        <svg width="380" height="380" viewBox="-110 -110 220 220" style={{ flexShrink: 0 }}>
          {fronds.map((f, i) => (
            <path key={i} d={frondSvgPath(f, 100)} fill={FROND_HEX[f.color]} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
