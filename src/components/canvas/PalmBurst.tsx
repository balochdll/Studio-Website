"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Color, ExtrudeGeometry, MathUtils, Quaternion, Shape, Vector3, type Group, type InterleavedBufferAttribute, type Mesh, type MeshLambertMaterial } from "three";
import type { Line2 } from "three/examples/jsm/lines/Line2.js";
import { buildFronds, FROND_HEX, frondOutline, frondPath, type Frond } from "@/lib/fronds";
import { scene } from "@/lib/scene";

const GRAPHITE = new Color("#414860");
const INK = new Color("#0c1022");
const BLUE_PENCIL = "#5fa6e4";
const FPS = 12; // hand-drawn lines are redrawn "on twos"

/**
 * How far the fronds reach from the centre of the burst, in burst units, at rest and fully
 * exploded (each frond pulled 0.3 along its own direction). Measured from `buildFronds`.
 */
const REACH = {
  rest: { left: 0.84, right: 0.94, top: 0.86 },
  exploded: { left: 1.12, right: 1.24, top: 1.15 },
};
/** On narrow screens the burst stays this far below the top of the screen (in CSS pixels), clear of the header. */
const NARROW_TOP = 88;
/** And this far in from either side. */
const NARROW_SIDE = 20;
/** The burst fades out over this many screen heights once its stage starts to scroll away. */
const LEAVE = 0.2;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

type Blade = {
  key: string;
  hex: string;
  geometry: ExtrudeGeometry;
  /** Closed outline as flat xyz triples. */
  outline: number[];
  axis: Vector3;
  /** Unit vector pointing along the frond, for pulling it outward. */
  dir: [number, number];
  tilt: number;
  z: number;
};

function shapeFrom(points: [number, number][]): Shape {
  const s = new Shape();
  points.forEach(([x, y], i) => (i === 0 ? s.moveTo(x, y) : s.lineTo(x, y)));
  s.closePath();
  return s;
}

function extrude(shape: Shape): ExtrudeGeometry {
  const g = new ExtrudeGeometry(shape, {
    depth: 1,
    bevelEnabled: true,
    bevelThickness: 0.28,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 16,
  });
  g.translate(0, 0, -0.5);
  return g;
}

function flat(points: [number, number][]): number[] {
  const out: number[] = [];
  for (const [x, y] of points) out.push(x, y, 0);
  out.push(points[0][0], points[0][1], 0);
  return out;
}

function makeBlade(f: Frond, i: number): Blade {
  const pts = frondOutline(f, 22);
  const a = (f.angle * Math.PI) / 180;
  return {
    key: `${f.color}-${i}`,
    hex: FROND_HEX[f.color],
    geometry: extrude(shapeFrom(pts)),
    outline: flat(pts),
    axis: new Vector3(-Math.sin(a), Math.cos(a), 0),
    dir: [Math.cos(a), Math.sin(a)],
    tilt: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 3) * 0.09),
    z: i * 0.01,
  };
}

function makeTrunk(): { geometry: ExtrudeGeometry; outline: number[] } {
  const s = new Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(-0.26, -0.38, -0.5, -1.04, -0.52, -1.88);
  s.lineTo(-0.37, -1.88);
  s.bezierCurveTo(-0.39, -1.18, -0.22, -0.46, 0, 0);
  const pts = s.getPoints(18).map((p) => [p.x, p.y] as [number, number]);
  return { geometry: extrude(s), outline: flat(pts) };
}

/**
 * Wobble a line the way a re-traced pencil drawing wobbles between frames.
 * Writes into the line's existing GPU buffer (one start and one end point per
 * segment) so that redrawing twelve times a second allocates nothing.
 */
function boil(line: Line2, base: number[], seed: number, amp: number) {
  const attr = line.geometry.attributes.instanceStart as InterleavedBufferAttribute | undefined;
  if (!attr) return;
  const out = attr.data.array as Float32Array;
  const points = base.length / 3;
  const px = (k: number) => base[k * 3] + amp * (Math.sin(k * 0.9 + seed * 7.1) + Math.sin(k * 0.37 + seed * 3.3)) * 0.5;
  const py = (k: number) => base[k * 3 + 1] + amp * (Math.cos(k * 0.8 + seed * 5.3) + Math.sin(k * 0.29 + seed * 9.7)) * 0.5;
  for (let k = 0; k < points - 1 && k * 6 + 5 < out.length; k++) {
    out[k * 6] = px(k);
    out[k * 6 + 1] = py(k);
    out[k * 6 + 3] = px(k + 1);
    out[k * 6 + 4] = py(k + 1);
  }
  attr.data.needsUpdate = true;
}

/**
 * The logo's palm burst in four media, chosen by `scene.hero.progress`:
 * 0 pencil test, 1 ink and paint (cel), 2 flat vector, 3 lit 3D.
 */
export function PalmBurst() {
  const { viewport, size: canvasSize } = useThree();
  const root = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const bladeGroups = useRef<(Group | null)[]>([]);
  const fills = useRef<(MeshLambertMaterial | null)[]>([]);
  const inkLines = useRef<(Line2 | null)[]>([]);
  const sketchLines = useRef<(Line2 | null)[]>([]);
  const guides = useRef<Group>(null);
  const trunkMesh = useRef<Mesh>(null);
  const state = useRef({ age: 0, clock: 0, frame: -1, px: 0, py: 0, side: 1, kinetic: 0, explode: 0, wasActive: false });

  const blades = useMemo(() => buildFronds().map(makeBlade), []);
  const trunk = useMemo(() => makeTrunk(), []);
  const colors = useMemo(() => blades.map((b) => new Color(b.hex)), [blades]);
  const outlines = useMemo(() => [...blades.map((b) => b.outline), trunk.outline], [blades, trunk]);
  const spokes = useMemo(
    () => buildFronds().map((f) => frondPath({ ...f, curl: 0, length: 1.12 }, 1).map(([x, y]) => [x, y, 0] as [number, number, number])),
    [],
  );
  const circle = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 72; i++) pts.push([Math.cos((i / 72) * Math.PI * 2) * 1.03, Math.sin((i / 72) * Math.PI * 2) * 1.03, 0]);
    return pts;
  }, []);
  const q = useMemo(() => new Quaternion(), []);
  const swing = useMemo(() => new Quaternion(), []);
  const forward = useMemo(() => new Vector3(0, 0, 1), []);
  const tmp = useMemo(() => new Color(), []);

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    const hero = scene.hero;
    g.visible = hero.active;
    if (!hero.active) {
      state.current.wasActive = false;
      return;
    }

    const s = state.current;
    // Count time in small steps so one slow frame cannot skip the entrance.
    const step = Math.min(dt, 0.1);
    s.age += step;
    s.clock += step;
    const t = s.clock;
    const still = scene.reducedMotion;
    const appear = still ? 1 : smooth(s.age / 0.9);

    const p = hero.progress;
    const pencil = 1 - smooth(p);
    const fill = smooth(p);
    const lineOpacity = p <= 1 ? 1 : 1 - smooth(p - 1);
    const solid = smooth(p - 2);

    // Where the burst sits: beside the copy on wide screens, above it on narrow ones.
    // Same breakpoint as the CSS, so the scene and the copy change layout together.
    const narrow = canvasSize.width < 768;
    // On arrival, or with motion reduced, take the section's settings at once: no slide in from old values.
    const snap = still || !s.wasActive;
    s.wasActive = true;
    s.side = snap ? scene.burst.side : MathUtils.damp(s.side, scene.burst.side, 4, dt);
    s.kinetic = still ? 0 : snap ? scene.burst.kinetic : MathUtils.damp(s.kinetic, scene.burst.kinetic, 5, dt);
    s.explode = snap ? scene.burst.explode : MathUtils.damp(s.explode, scene.burst.explode, 5, dt);

    const centreY = narrow ? viewport.height * 0.24 : viewport.height * 0.1;
    let size: number;
    let x: number;
    if (narrow) {
      // Keep every frond tip on screen and below the header, including when the fronds are
      // pulled apart or tilted towards the viewer in 3D: shrink and shift the burst to fit.
      const px = viewport.height / canvasSize.height;
      const reach = (k: "left" | "right" | "top") =>
        MathUtils.lerp(REACH.rest[k], REACH.exploded[k], s.explode) * (1 + 0.1 * solid + 0.25 * s.kinetic);
      const halfWidth = viewport.width / 2 - NARROW_SIDE * px;
      const roomAbove = viewport.height / 2 - NARROW_TOP * px - centreY;
      size = Math.min(viewport.width * 0.4, (2 * halfWidth) / (reach("left") + reach("right")), roomAbove / reach("top"));
      // Right of centre as in the logo, as far as the right-hand fronds allow.
      x = Math.max(-halfWidth + reach("left") * size, Math.min(viewport.width * 0.14, halfWidth - reach("right") * size));
    } else {
      size = Math.min(viewport.height * 0.36, viewport.width * 0.2);
      x = viewport.width * 0.23 * s.side;
    }
    const y = centreY - hero.offset * viewport.height;
    // Once the pinned stage starts to scroll away, fade the burst out rather than let it
    // slide off in pieces under the header.
    const stay = still ? 1 : 1 - smooth(-hero.offset / LEAVE);
    g.visible = stay > 0.01;
    const shown = appear * stay;
    s.px = MathUtils.damp(s.px, still ? 0 : scene.pointer.x, 4, dt);
    s.py = MathUtils.damp(s.py, still ? 0 : scene.pointer.y, 4, dt);
    g.position.set(x + s.px * 0.04 * (1 - solid), y - s.py * 0.04 * (1 - solid), 0);
    g.scale.setScalar(size * (0.94 + 0.06 * appear));

    if (spin.current) {
      const sway = still ? 0 : Math.sin(t * 0.45) * 0.3;
      spin.current.rotation.set(solid * (s.py * 0.22 - 0.12), solid * (s.px * 0.5 + sway), 0);
    }

    const depth = MathUtils.lerp(0.002, 0.1, solid);
    // On narrow screens the copy sits under the burst, so the trunk is left out.
    if (trunkMesh.current) {
      trunkMesh.current.scale.z = depth;
      trunkMesh.current.position.y = -0.3 * s.explode;
      trunkMesh.current.visible = !narrow;
    }
    blades.forEach((b, i) => {
      const bg = bladeGroups.current[i];
      if (bg) {
        const flutter = still ? 0 : Math.sin(t * 0.9 + i * 1.7) * 0.05;
        q.setFromAxisAngle(b.axis, solid * (b.tilt + flutter));
        // Motion-graphics loop: each frond swings and pulses a beat after the last.
        swing.setFromAxisAngle(forward, s.kinetic * 0.2 * Math.sin(t * 2.4 - i * 0.6));
        bg.quaternion.copy(q).multiply(swing);
        const pulse = 1 + s.kinetic * 0.2 * Math.sin(t * 3.2 - i * 0.7);
        bg.position.set(b.dir[0] * 0.3 * s.explode, b.dir[1] * 0.3 * s.explode, b.z);
        bg.scale.set(pulse, pulse, depth);
      }
    });
    fills.current.forEach((m, i) => {
      if (!m) return;
      const isTrunk = i === blades.length;
      const base = isTrunk ? INK : colors[i];
      m.color.copy(tmp.copy(base).multiplyScalar(solid * 0.8));
      m.emissive.copy(base);
      m.emissiveIntensity = 1 - 0.5 * solid;
      m.opacity = fill * shown;
      m.transparent = m.opacity < 0.999;
      m.depthWrite = m.opacity > 0.5;
    });

    // Redraw the hand-drawn lines twelve times a second.
    const frame = still ? 0 : Math.floor(t * FPS);
    const redraw = frame !== s.frame;
    s.frame = frame;
    const amp = MathUtils.lerp(0.014, 0.006, clamp01(p)) * (p > 1 ? 1 - smooth(p - 1) : 1) * (still ? 0 : 1);
    tmp.copy(GRAPHITE).lerp(INK, clamp01(p));
    outlines.forEach((base, i) => {
      const ink = inkLines.current[i];
      const sketch = sketchLines.current[i];
      if (ink) {
        ink.material.opacity = lineOpacity * shown;
        if (redraw && ink.material.opacity > 0.01) boil(ink, base, frame * 0.61 + i, amp);
        ink.material.color.copy(tmp);
        ink.material.linewidth = MathUtils.lerp(1.5, 2.6, clamp01(p));
        ink.visible = ink.material.opacity > 0.01 && !(narrow && i === blades.length);
        ink.position.z = (i < blades.length ? blades[i].z : -0.01) + 0.004;
      }
      if (sketch) {
        sketch.material.opacity = pencil * 0.45 * shown;
        if (redraw && sketch.material.opacity > 0.01) boil(sketch, base, frame * 0.37 + i * 3.1 + 11, amp * 2.2);
        sketch.visible = sketch.material.opacity > 0.01 && !(narrow && i === blades.length);
        sketch.position.z = (i < blades.length ? blades[i].z : -0.01) + 0.004;
      }
    });

    if (guides.current) {
      guides.current.visible = pencil > 0.01;
      guides.current.traverse((o) => {
        const m = (o as Line2).material as Line2["material"] | undefined;
        if (m && "linewidth" in m) m.opacity = pencil * 0.75 * shown;
      });
    }
  });

  return (
    <group ref={root} visible={false}>
      <group ref={spin}>
        {/* Blue-pencil construction lines, visible only in the pencil test */}
        <group ref={guides} position={[0, 0, -0.02]}>
          <Line points={circle} color={BLUE_PENCIL} lineWidth={1} transparent />
          {spokes.map((pts, i) => (
            <Line key={i} points={pts} color={BLUE_PENCIL} lineWidth={1} transparent />
          ))}
          <Line points={[[-1.2, 0, 0], [1.2, 0, 0]]} color={BLUE_PENCIL} lineWidth={1} transparent />
          <Line points={[[0, -1.2, 0], [0, 1.2, 0]]} color={BLUE_PENCIL} lineWidth={1} transparent />
        </group>

        {/* Trunk */}
        <group position={[0, 0, -0.01]}>
          <mesh ref={trunkMesh} geometry={trunk.geometry} scale={[1, 1, 0.002]}>
            <meshLambertMaterial
              ref={(m) => {
                fills.current[blades.length] = m;
              }}
              transparent
              opacity={0}
            />
          </mesh>
        </group>

        {blades.map((b, i) => (
          <group
            key={b.key}
            ref={(el) => {
              bladeGroups.current[i] = el;
            }}
          >
            <mesh geometry={b.geometry} renderOrder={i}>
              <meshLambertMaterial
                ref={(m) => {
                  fills.current[i] = m;
                }}
                transparent
                opacity={0}
              />
            </mesh>
          </group>
        ))}

        {outlines.map((pts, i) => (
          <group key={i}>
            <Line
              ref={(l) => {
                inkLines.current[i] = l as unknown as Line2;
              }}
              points={pts}
              color="#414860"
              lineWidth={1.5}
              transparent
              opacity={0}
              frustumCulled={false}
            />
            <Line
              ref={(l) => {
                sketchLines.current[i] = l as unknown as Line2;
              }}
              points={pts}
              color="#414860"
              lineWidth={1}
              transparent
              opacity={0}
              frustumCulled={false}
            />
          </group>
        ))}
      </group>
    </group>
  );
}
