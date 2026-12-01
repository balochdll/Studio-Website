"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, type Group, type Mesh, type MeshStandardMaterial } from "three";
import { CONTACT_TIME, ROAD_HALF_LENGTH, ROAD_WIDTH, stateAt, VEHICLE_LENGTH, VEHICLE_WIDTH } from "@/lib/scenario";
import { holdAt, timeAt } from "@/lib/scenarioTimeline";
import { scene } from "@/lib/scene";

const ASPHALT = "#2b3145";
const PAINT = "#f1f5f7";
const A_COLOR = "#2b8fcb";
const B_COLOR = "#ff6f2c";
const L = ROAD_HALF_LENGTH;
/** Narrow screens: bottom of the fixed header, in CSS pixels. */
const NARROW_HEADER = 80;
/** Narrow screens: the copy's background starts fading in this many CSS pixels above the copy (5rem in ScenarioStage). */
const NARROW_FADE = 80;

function Vehicle({ color, brake }: { color: string; brake?: React.Ref<MeshStandardMaterial> }) {
  // Drawn pointing along +x; the group that holds it is turned to face its direction of travel.
  return (
    <group>
      <mesh position={[0, 0, 0.45]}>
        <boxGeometry args={[VEHICLE_LENGTH, VEHICLE_WIDTH, 0.7]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.45} />
      </mesh>
      <mesh position={[-0.25, 0, 1.05]}>
        <boxGeometry args={[VEHICLE_LENGTH * 0.52, VEHICLE_WIDTH * 0.86, 0.55]} />
        <meshStandardMaterial color="#0c1022" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[-VEHICLE_LENGTH / 2 - 0.02, 0, 0.5]}>
        <boxGeometry args={[0.06, VEHICLE_WIDTH * 0.8, 0.16]} />
        <meshStandardMaterial ref={brake} color="#5a1420" emissive="#ff2a3c" emissiveIntensity={0} />
      </mesh>
    </group>
  );
}

/** Dashes down the middle of a road, stopping short of the junction. */
function CentreLine({ vertical }: { vertical?: boolean }) {
  const dashes = useMemo(() => {
    const out: number[] = [];
    for (let d = ROAD_WIDTH / 2 + 3; d < L - 1; d += 6) out.push(d, -d);
    return out;
  }, []);
  return (
    <>
      {dashes.map((d) => (
        <mesh key={d} position={vertical ? [0, d, 0.02] : [d, 0, 0.02]}>
          <planeGeometry args={vertical ? [0.18, 3] : [3, 0.18]} />
          <meshBasicMaterial color={PAINT} transparent opacity={0.7} />
        </mesh>
      ))}
    </>
  );
}

/**
 * The invented two-vehicle scenario, drawn flat on the ground plane. Scroll
 * plays it forward in plan view; at the point of contact the view tilts to
 * three-quarter and moves in.
 */
export function ScenarioScene() {
  const { viewport, size: canvasSize } = useThree();
  const root = useRef<Group>(null);
  const tilt = useRef<Group>(null);
  const carA = useRef<Group>(null);
  const carB = useRef<Group>(null);
  const trailA = useRef<Mesh>(null);
  const trailB = useRef<Mesh>(null);
  const brake = useRef<MeshStandardMaterial>(null);
  const marker = useRef<Mesh>(null);
  const shown = useRef({ p: 0 });
  const start = useMemo(() => stateAt(0), []);

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    const stage = scene.scenario;
    g.visible = stage.active;
    if (!stage.active) return;

    const still = scene.reducedMotion;
    // With motion reduced, show the moment of contact in plan view.
    const target = still ? 0.8 : stage.progress;
    shown.current.p = still ? target : MathUtils.damp(shown.current.p, target, 12, dt);
    const p = shown.current.p;
    const s = stateAt(timeAt(p));
    const hold = still ? 0 : holdAt(p);
    const view = hold * hold * (3 - 2 * hold);

    const narrow = canvasSize.width < 768;
    // Fit the whole approach at first, then move in on the junction.
    const span = L * 2;
    const close = MathUtils.lerp(1, 2.4, Math.max(view, Math.min(1, s.t / CONTACT_TIME) ** 3 * 0.45));
    let fit: number;
    let junctionY: number;
    if (narrow) {
      // The copy starts 42svh down the stage (see ScenarioStage) and fades in over the scene
      // above it. Both vehicles and the junction stay in the clear band between the header
      // and that fade; the empty ends of the roads may run under either.
      const px = viewport.height / canvasSize.height;
      const bandTop = NARROW_HEADER + 40;
      const bandBottom = canvasSize.height * 0.42 - NARROW_FADE;
      // Vehicle B starts this far below the junction.
      const below = -start.b.y + VEHICLE_LENGTH;
      const perMetre = Math.min((canvasSize.width * 0.92) / span, (bandBottom - bandTop) / below);
      // At first the junction sits high so B's whole approach fits; at contact it moves to the band's middle.
      const atStart = bandBottom - below * perMetre;
      const middle = (NARROW_HEADER + bandBottom) / 2;
      fit = perMetre * px;
      // Follow the stage as it scrolls (at the end the copy is taller than the screen, so the
      // stage rises), but never take the junction up under the header.
      const onScreen = Math.max(NARROW_HEADER + 56, MathUtils.lerp(atStart, middle, view) + stage.offset * canvasSize.height);
      junctionY = (canvasSize.height / 2 - onScreen) * px;
    } else {
      fit = Math.min(viewport.width * 0.46, viewport.height * 0.86) / span;
      junctionY = -stage.offset * viewport.height;
    }
    g.scale.setScalar(fit * close);
    g.position.set(narrow ? 0 : viewport.width * 0.22, junctionY, 0);
    if (tilt.current) tilt.current.rotation.set(-view * 1.02, 0, view * 0.5);

    if (carA.current) carA.current.position.set(s.a.x, s.a.y, 0);
    if (carB.current) carB.current.position.set(s.b.x, s.b.y, 0);
    if (brake.current) brake.current.emissiveIntensity = s.a.braking ? 2.2 : 0;

    // Paths travelled so far, as strips on the road.
    if (trailA.current) {
      const len = Math.max(0.001, s.a.x - start.a.x);
      trailA.current.scale.x = len;
      trailA.current.position.x = start.a.x + len / 2;
    }
    if (trailB.current) {
      const len = Math.max(0.001, s.b.y - start.b.y);
      trailB.current.scale.y = len;
      trailB.current.position.y = start.b.y + len / 2;
    }
    if (marker.current) {
      const hit = s.t >= CONTACT_TIME - 1e-6;
      marker.current.visible = hit;
      marker.current.scale.setScalar(hit ? 1 + view * 0.4 : 1);
    }
  });

  return (
    <group ref={root} visible={false}>
      <group ref={tilt}>
        {/* No ground plane: the roads sit directly on the page, so nothing large passes behind the copy. */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[L * 2, ROAD_WIDTH]} />
          <meshBasicMaterial color={ASPHALT} />
        </mesh>
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[ROAD_WIDTH, L * 2]} />
          <meshBasicMaterial color={ASPHALT} />
        </mesh>
        <CentreLine />
        <CentreLine vertical />
        {/* Stop line for the northbound road */}
        <mesh position={[ROAD_WIDTH / 4, -ROAD_WIDTH / 2 - 0.6, 0.02]}>
          <planeGeometry args={[ROAD_WIDTH / 2, 0.4]} />
          <meshBasicMaterial color={PAINT} />
        </mesh>

        <mesh ref={trailA} position={[0, 0, 0.03]}>
          <planeGeometry args={[1, 0.5]} />
          <meshBasicMaterial color={A_COLOR} transparent opacity={0.55} />
        </mesh>
        <mesh ref={trailB} position={[0, 0, 0.03]}>
          <planeGeometry args={[0.5, 1]} />
          <meshBasicMaterial color={B_COLOR} transparent opacity={0.55} />
        </mesh>

        <mesh ref={marker} position={[-VEHICLE_WIDTH / 2, 0, 0.04]} visible={false}>
          <ringGeometry args={[3.2, 3.6, 48]} />
          <meshBasicMaterial color="#8ccb2a" />
        </mesh>

        <group ref={carA}>
          <Vehicle color={A_COLOR} brake={brake} />
        </group>
        <group ref={carB} rotation={[0, 0, Math.PI / 2]}>
          <Vehicle color={B_COLOR} />
        </group>
      </group>
    </group>
  );
}
