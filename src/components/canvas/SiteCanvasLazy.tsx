"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { anyStageActive, onStageChange } from "@/lib/scene";

const SiteCanvas = dynamic(() => import("./SiteCanvas").then((m) => m.SiteCanvas), { ssr: false });

/**
 * Loads the 3D canvas, and the large three.js library behind it, only when a page has a
 * 3D scene near the screen, and only once the browser is idle. Pages with no scene never
 * download it. Without WebGL the pages are told straight away to show their still artwork.
 */
export function SiteCanvasLazy() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    let supported = false;
    try {
      supported = !!document.createElement("canvas").getContext("webgl2");
    } catch {}
    if (!supported) {
      document.documentElement.dataset.canvas = "off";
      return;
    }
    let idle: number | undefined;
    const start = () => setLoad(true);
    const check = () => {
      if (!anyStageActive() || idle !== undefined) return;
      idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(start, { timeout: 800 }) : Number(setTimeout(start, 200));
    };
    check();
    const off = onStageChange(check);
    return off;
  }, []);

  return load ? <SiteCanvas /> : null;
}
