export type CarId = 'halden' | 'vesper' | 'tarn';
export type CourseId = 'forest' | 'snow' | 'bavaria' | 'srilanka';
export type ConditionId = 'evening' | 'mist' | 'clear' | 'night';
export type CameraMode = 'chase' | 'far' | 'bonnet' | 'cockpit' | 'bumper';

export interface DamageSummary {
  body: number;
  engine: number;
  gearbox: number;
  suspension: number;
  steering: number;
  lights: number;
}

export interface CarTelemetry {
  s: number | null;
  d: number | null;
  speed: number | null;
  gear: number;
  rpm: number;
  pos: number[] | null;
  hold: boolean;
  damage: DamageSummary;
  up: number | null;
  lights: boolean;
}

export interface RunTelemetry {
  phase: string;
  clock: number | null;
  countdown: number | null;
  penalty: number;
  splits: (number | null)[];
  resets: number;
}

export interface SimState {
  page: string;
  mode: string;
  paused: boolean;
  building: boolean;
  camera: string | null;
  view: string | null;
  spec: Record<string, unknown> | null;
  car: CarTelemetry | null;
  run: RunTelemetry | null;
  drive: {
    t: number | null;
    auto: boolean;
    ghost: boolean;
    calls: number;
    dropped: number;
    ghostSamples: number;
  } | null;
  replay: { time: number | null; duration: number | null; playing: boolean } | null;
}

export interface DriveOptions {
  course?: CourseId;
  reverse?: boolean;
  condition?: ConditionId;
  car?: CarId;
  level?: string;
  tyre?: string;
  livery?: string;
  ai?: boolean;
  s?: number;
  t?: number;
}

export interface StepOptions {
  hz?: number;
  paint?: 'all' | 'last' | 'none';
}

export interface LiveryInfo {
  id: string;
  name?: string;
  [key: string]: unknown;
}
