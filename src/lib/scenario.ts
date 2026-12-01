/**
 * An invented two-vehicle scenario for the legal animation demonstration.
 * The figures are made up to show the format; they are not from any case
 * and this is an illustration, not an engineering simulation.
 *
 * Units are metres and seconds. x runs east, y runs north, and the roads
 * cross at the origin.
 */

const MPH = 2.236936;
const FEET = 3.28084;

export const mph = (metresPerSecond: number) => metresPerSecond * MPH;
export const feet = (metres: number) => metres * FEET;

export const VEHICLE_LENGTH = 4.6;
export const VEHICLE_WIDTH = 1.9;

/** Vehicle A: eastbound at 35 mph, brakes hard, still moving at contact. */
const A_SPEED = 35 / MPH;
const A_BRAKING = 6.5; // metres per second squared
/** Vehicle B: northbound at a steady 25 mph. */
const B_SPEED = 25 / MPH;

/** Seconds after the start at which vehicle A begins braking. */
export const BRAKE_TIME = 1.6;
/** Seconds after the start at which the vehicles meet. */
export const CONTACT_TIME = 3.0;

/** Distance vehicle A has covered after `t` seconds. */
function travelledA(t: number): number {
  if (t <= BRAKE_TIME) return A_SPEED * t;
  const b = t - BRAKE_TIME;
  return A_SPEED * BRAKE_TIME + A_SPEED * b - 0.5 * A_BRAKING * b * b;
}

// Start positions are set so that A's front reaches B's near side as B's
// middle crosses A's lane.
const A_START = -(travelledA(CONTACT_TIME) + VEHICLE_LENGTH / 2 + VEHICLE_WIDTH / 2);
const B_START = -B_SPEED * CONTACT_TIME;

export type VehicleState = { x: number; y: number; speed: number; braking: boolean };
export type ScenarioState = {
  t: number;
  a: VehicleState;
  b: VehicleState;
  /** Distance between the two vehicles' centres. */
  gap: number;
};

/** Where both vehicles are, and how fast, `t` seconds into the scenario. */
export function stateAt(time: number): ScenarioState {
  const t = Number.isFinite(time) ? Math.min(CONTACT_TIME, Math.max(0, time)) : 0;
  const braking = t > BRAKE_TIME;
  const a: VehicleState = {
    x: A_START + travelledA(t),
    y: 0,
    speed: braking ? A_SPEED - A_BRAKING * (t - BRAKE_TIME) : A_SPEED,
    braking,
  };
  const b: VehicleState = { x: 0, y: B_START + B_SPEED * t, speed: B_SPEED, braking: false };
  return { t, a, b, gap: Math.hypot(a.x - b.x, a.y - b.y) };
}

/** How far each road is drawn from the junction, in metres. */
export const ROAD_HALF_LENGTH = Math.ceil(Math.max(-A_START, -B_START) + 8);
export const ROAD_WIDTH = 7.4;
