"use client";

import {
  Component,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { anyStageActive, onStageChange } from "@/lib/scene";
import { PalmBurst } from "./PalmBurst";
import { ExplodedMachine } from "./ExplodedMachine";
import { ScenarioScene } from "./ScenarioScene";

type Mode = "pending" | "on" | "off";

let webgl: boolean | undefined;

/** Whether this browser can create a WebGL 2 context. Checked once. */
function webglAvailable(): boolean {
  if (webgl === undefined) {
    try {
      webgl = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

const never = () => () => {};

/** If the renderer fails to start, drop the canvas instead of taking the page down with it. */
class CanvasBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Studio lighting generated in code, so nothing is fetched from a CDN. */
function Lighting() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    // three.js scenes are mutable objects by design; this is the supported way to light one.
    /* eslint-disable react-hooks/immutability */
    scene.environment = env;
    scene.environmentIntensity = 0.5;
    return () => {
      scene.environment = null;
      /* eslint-enable react-hooks/immutability */
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <directionalLight
        position={[-4, -1, 2]}
        intensity={0.45}
        color="#9fd0ff"
      />
    </>
  );
}

/**
 * The one WebGL canvas for the whole site. It stays mounted across page
 * changes and only renders while a scene's section is near the viewport.
 * If WebGL is missing or the context is lost, it removes itself and the
 * pages fall back to their static artwork.
 */
export function SiteCanvas() {
  // "pending" on the server and during hydration, then the real answer in the browser.
  const supported = useSyncExternalStore<boolean | null>(
    never,
    webglAvailable,
    () => null,
  );
  const [lost, setLost] = useState(false);
  const mode: Mode =
    supported === null ? "pending" : supported && !lost ? "on" : "off";
  const [running, setRunning] = useState(false);
  // Phones render at a lower resolution: the scenes are small there and batteries matter.
  const [maxDpr, setMaxDpr] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 1.25 : 1.75,
  );

  useEffect(() => {
    document.documentElement.dataset.canvas = mode;
  }, [mode]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      clearTimeout(timer);
      if (anyStageActive()) setRunning(true);
      // Keep drawing briefly after the last scene leaves so it can hide itself.
      else timer = setTimeout(() => setRunning(false), 400);
    };
    update();
    const off = onStageChange(update);
    return () => {
      off();
      clearTimeout(timer);
    };
  }, []);

  if (mode !== "on") return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5]">
      <CanvasBoundary onError={() => setLost(true)}>
        <Canvas
          flat
          style={{ pointerEvents: "none" }}
        frameloop={running ? "always" : "never"}
          dpr={[1, maxDpr]}
          camera={{ fov: 35, position: [0, 0, 6], near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.localClippingEnabled = true;
            gl.domElement.addEventListener("webglcontextlost", () =>
              setLost(true),
            );
          }}
        >
          <PerformanceMonitor onDecline={() => setMaxDpr(1)} />
          <Lighting />
          <PalmBurst />
          <ExplodedMachine />
          <ScenarioScene />
        </Canvas>
      </CanvasBoundary>
    </div>
  );
}
