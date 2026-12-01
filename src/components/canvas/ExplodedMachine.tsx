"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { DoubleSide, LatheGeometry, MathUtils, Plane, Vector2, Vector3, type Group, type MeshStandardMaterial } from "three";
import { partOffset, PUMP_PARTS } from "@/lib/explode";
import { scene } from "@/lib/scene";

const SPREAD = 0.62;
const QUARTER = Math.PI / 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Where each part sits along the shaft when the pump is assembled. */
const HOME: Record<string, number> = {
  suction: -0.78,
  casing: -0.3,
  impeller: -0.3,
  seal: 0.14,
  bearing: 0.78,
  coupling: 1.52,
};

const STEEL = { color: "#cfd6de", metalness: 0.9, roughness: 0.28 };
const DARK = { color: "#2a3045", metalness: 0.6, roughness: 0.5 };
const PAINT = { color: "#12b0b3", metalness: 0.25, roughness: 0.42 };

/** A cylinder lying along the shaft (x) axis. */
function Cyl({ r, h, x = 0, y = 0, z = 0, seg = 48, ...mat }: { r: number; h: number; x?: number; y?: number; z?: number; seg?: number; color: string; metalness: number; roughness: number }) {
  return (
    <mesh position={[x, y, z]} rotation={[0, 0, QUARTER]}>
      <cylinderGeometry args={[r, r, h, seg]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

function Bolts({ count, radius, x, r = 0.04, h = 0.14 }: { count: number; radius: number; x: number; r?: number; h?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return <Cyl key={i} r={r} h={h} x={x} y={Math.cos(a) * radius} z={Math.sin(a) * radius} seg={12} {...DARK} />;
      })}
    </>
  );
}

/**
 * A centrifugal pump built from primitives. Scroll progress pulls the parts
 * apart along the shaft, then cuts the casing open.
 */
export function ExplodedMachine() {
  const { viewport, size: canvasSize } = useThree();
  const root = useRef<Group>(null);
  const turn = useRef<Group>(null);
  const parts = useRef<Record<string, Group | null>>({});
  const impeller = useRef<Group>(null);
  const casing = useRef<Group>(null);
  const casingMats = useRef<MeshStandardMaterial[]>([]);
  const state = useRef({ px: 0, shown: 0 });

  const cut = useMemo(() => new Plane(new Vector3(0, 0, -1), 5), []);
  const localCut = useMemo(() => new Plane(), []);
  const volute = useMemo(() => {
    const outer: [number, number][] = [[0.36, -0.45], [0.7, -0.45], [1.0, -0.38], [1.12, -0.2], [1.12, 0.2], [1.0, 0.38], [0.42, 0.45]];
    const inner: [number, number][] = [[0.42, 0.37], [0.95, 0.3], [1.04, 0.16], [1.04, -0.16], [0.95, -0.3], [0.7, -0.37], [0.36, -0.37], [0.36, -0.45]];
    return new LatheGeometry([...outer, ...inner].map(([r, y]) => new Vector2(r, y)), 72);
  }, []);

  const registerCasingMat = (m: MeshStandardMaterial | null) => {
    if (m && !casingMats.current.includes(m)) {
      m.clippingPlanes = [cut];
      casingMats.current.push(m);
    }
  };

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    const stage = scene.machine;
    g.visible = stage.active;
    if (!stage.active) return;

    const still = scene.reducedMotion;
    // Same breakpoint as the CSS, so the scene and the copy change layout together.
    const narrow = canvasSize.width < 768;
    // On narrow or reduced-motion screens the sequence moves in three clear steps.
    const raw = still ? 0.62 : stage.progress;
    const target = narrow && !still ? Math.round(raw * 3) / 3 : raw;
    const s = state.current;
    s.shown = still ? target : MathUtils.damp(s.shown, target, narrow ? 3 : 12, dt);
    const p = s.shown;

    const open = clamp01((p - 0.7) / 0.24);
    // Parts spread out, then close most of the way back up while the casing is cut open,
    // so the impeller ends up back inside it.
    const explode = clamp01((p - 0.06) / 0.56) * (1 - 0.78 * open * open * (3 - 2 * open));

    const sizeA = narrow ? viewport.width * 0.2 : Math.min(viewport.height * 0.27, viewport.width * 0.13);
    const sizeE = narrow ? viewport.width * 0.125 : Math.min(viewport.height * 0.17, viewport.width * 0.07);
    const size = MathUtils.lerp(sizeA, sizeE, explode);
    const x = narrow ? 0 : viewport.width * 0.2;
    const y = (narrow ? viewport.height * 0.2 : 0) - stage.offset * viewport.height;
    g.position.set(x, y, 0);
    g.scale.setScalar(size);

    s.px = MathUtils.damp(s.px, still ? 0 : scene.pointer.x, 3, dt);
    if (turn.current) {
      turn.current.rotation.set(0.3, -0.8 + p * 0.45 + s.px * 0.18, 0);
      // Keep the growing assembly centred as it spreads toward the drive end.
      turn.current.position.x = -0.95 * explode;
    }

    for (const part of PUMP_PARTS) {
      const pg = parts.current[part.id];
      if (pg) pg.position.x = HOME[part.id] + partOffset(part, explode, SPREAD);
    }
    if (impeller.current && !still) impeller.current.rotation.x += dt * (0.8 + open * 5);

    // Cut the casing in half, in the casing's own space, to show the impeller.
    if (casing.current) {
      localCut.set(cut.normal.set(0, 0, -1), MathUtils.lerp(2.5, 0.02, open));
      casing.current.updateWorldMatrix(true, false);
      cut.copy(localCut).applyMatrix4(casing.current.matrixWorld);
    }
  });

  return (
    <group ref={root} visible={false}>
      <group ref={turn}>
        <group
          ref={(el) => {
            parts.current.suction = el;
          }}
        >
          <Cyl r={0.36} h={0.5} {...PAINT} />
          <Cyl r={0.56} h={0.09} x={-0.25} {...PAINT} />
          <Bolts count={8} radius={0.47} x={-0.25} />
        </group>

        <group
          ref={(el) => {
            parts.current.casing = el;
            casing.current = el;
          }}
        >
          <mesh geometry={volute} rotation={[0, 0, -QUARTER]}>
            <meshStandardMaterial ref={registerCasingMat} {...PAINT} side={DoubleSide} />
          </mesh>
          <mesh position={[0, 1.38, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.7, 40, 1, true]} />
            <meshStandardMaterial ref={registerCasingMat} {...PAINT} side={DoubleSide} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <cylinderGeometry args={[0.36, 0.36, 0.08, 40]} />
            <meshStandardMaterial ref={registerCasingMat} {...PAINT} side={DoubleSide} />
          </mesh>
        </group>

        <group
          ref={(el) => {
            parts.current.impeller = el;
          }}
        >
          <group ref={impeller}>
            <Cyl r={0.16} h={0.36} color="#ff6f2c" metalness={0.5} roughness={0.35} />
            <Cyl r={0.8} h={0.05} x={0.12} color="#ff6f2c" metalness={0.5} roughness={0.35} />
            {Array.from({ length: 7 }, (_, i) => (
              <group key={i} rotation={[(i / 7) * Math.PI * 2, 0, 0]}>
                <mesh position={[-0.02, 0.48, 0]} rotation={[0.62, 0, 0]}>
                  <boxGeometry args={[0.22, 0.56, 0.045]} />
                  <meshStandardMaterial color="#ff6f2c" metalness={0.5} roughness={0.35} />
                </mesh>
              </group>
            ))}
          </group>
        </group>

        <group
          ref={(el) => {
            parts.current.seal = el;
          }}
        >
          <Cyl r={0.2} h={0.22} {...DARK} />
          {[-0.07, 0.07].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, QUARTER, 0]}>
              <torusGeometry args={[0.24, 0.045, 16, 48]} />
              <meshStandardMaterial color="#ff5547" metalness={0.2} roughness={0.5} />
            </mesh>
          ))}
        </group>

        <group
          ref={(el) => {
            parts.current.bearing = el;
          }}
        >
          <Cyl r={0.4} h={0.9} color="#e4e9ee" metalness={0.35} roughness={0.5} />
          <Cyl r={0.58} h={0.08} x={-0.45} color="#e4e9ee" metalness={0.35} roughness={0.5} />
          <Bolts count={6} radius={0.49} x={-0.45} />
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.8, 0.12, 0.95]} />
            <meshStandardMaterial color="#e4e9ee" metalness={0.35} roughness={0.5} />
          </mesh>
          <Cyl r={0.11} h={2.6} x={-0.2} {...STEEL} />
        </group>

        <group
          ref={(el) => {
            parts.current.coupling = el;
          }}
        >
          <Cyl r={0.32} h={0.14} x={-0.09} color="#2b8fcb" metalness={0.4} roughness={0.4} />
          <Cyl r={0.32} h={0.14} x={0.09} color="#2b8fcb" metalness={0.4} roughness={0.4} />
          <Bolts count={6} radius={0.22} x={0} r={0.035} h={0.34} />
        </group>
      </group>
    </group>
  );
}
