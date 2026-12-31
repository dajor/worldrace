import type {
  CameraMode,
  DriveOptions,
  LiveryInfo,
  SimState,
  StepOptions,
} from './types';

const CAMERA_ORDER: CameraMode[] = ['chase', 'far', 'bonnet', 'cockpit', 'bumper'];

export class SimulationApi {
  public readonly apiVersion = 1;

  constructor(private readonly engine: Record<string, any>) {}

  private get rally(): any {
    return (window as any).rally;
  }

  public state(): SimState {
    return this.rally.state();
  }

  public step(dt = 1 / 60, opts: StepOptions = {}): SimState {
    return this.rally.step(dt, opts);
  }

  public paint(): void {
    this.rally.paint();
  }

  public async drive(opts: DriveOptions): Promise<SimState> {
    return this.rally.drive(opts);
  }

  public jump(s: number): SimState {
    return this.rally.jump(s);
  }

  public async page(name: string): Promise<string> {
    return this.rally.page(name);
  }

  public setCamera(mode: CameraMode): { camera: string | null; view: string | null } {
    const internalMode = mode === 'cockpit' ? 'cockpit' : mode;
    const r = this.rally;
    r.flow.handle({ type: 'command', name: 'camera' });
    for (let i = 0; i < 8; i++) {
      const cur = r.theatre.cams.mode;
      const curNorm = cur === 'driver' ? 'cockpit' : cur;
      if (curNorm === internalMode) break;
      r.flow.handle({ type: 'command', name: 'camera' });
    }
    r.step(1 / 60, { hz: 60, paint: 'none' });
    return { camera: r.state().camera, view: r.state().view };
  }

  public getCameraOrder(): CameraMode[] {
    return [...CAMERA_ORDER];
  }

  public setLights(on: boolean): void {
    this.rally.lights(!!on);
  }

  public setHudHidden(hidden: boolean): void {
    this.rally.ui.hide(!!hidden);
  }

  public liveries(car: string): LiveryInfo[] {
    const fn = this.engine.zo;
    if (typeof fn === 'function') return fn(car);
    return [];
  }

  public stats(): unknown {
    return this.rally.stats();
  }

  public memory(): unknown {
    return this.rally.memory();
  }

  public trackSummary() {
    const s = this.rally.theatre.stage;
    return {
      id: s.id,
      name: s.name,
      reverse: s.reverse,
      length: s.length,
      ds: s.ds,
      n: s.n,
      startS: s.startS,
      finishS: s.finishS,
      splits: Array.from(s.splits),
      noteCount: Array.isArray(s.notes) ? s.notes.length : 0,
      solidCount: Array.isArray(s.allSolids) ? s.allSolids.length : 0,
    };
  }

  public aimAtNearestSolid(opts: {
    sPos: number;
    d?: number;
    kind?: string;
    speedKmh?: number;
    minDist?: number;
    maxDist?: number;
  }): { found: boolean; targetKind?: string; distance?: number; pos?: number[] } {
    const r = this.rally;
    const v = r.g.actor.v;
    const kind = opts.kind || 'tree';
    const spd = (opts.speedKmh ?? 65) / 3.6;
    const minD = opts.minDist ?? 10;
    const maxD = opts.maxDist ?? 65;
    v.reset(opts.sPos, opts.d ?? 0);
    v.hold = false;
    const pos = Array.from(v.pos) as number[];
    let best: any = null;
    let bestDist = Infinity;
    for (const s of r.theatre.stage.allSolids) {
      if (!s || s.down || s.kind !== kind) continue;
      const dist = Math.hypot(s.x - pos[0], s.z - pos[2]);
      if (dist >= minD && dist <= maxD && dist < bestDist) {
        bestDist = dist;
        best = s;
      }
    }
    if (!best) return { found: false, pos };

    const q = Array.from(v.quat) as number[];
    const fx = 2 * (q[0] * q[2] + q[3] * q[1]);
    const fz = 1 - 2 * (q[0] * q[0] + q[1] * q[1]);
    const curYaw = Math.atan2(fx, fz);
    const targetYaw = Math.atan2(best.x - pos[0], best.z - pos[2]);
    let dyaw = targetYaw - curYaw;
    while (dyaw > Math.PI) dyaw -= 2 * Math.PI;
    while (dyaw < -Math.PI) dyaw += 2 * Math.PI;
    const sy = Math.sin(dyaw / 2);
    const cy = Math.cos(dyaw / 2);
    v.quat.set([
      cy * q[0] + sy * q[2],
      cy * q[1] + sy * q[3],
      cy * q[2] - sy * q[0],
      cy * q[3] - sy * q[1],
    ]);
    v.vel.set([Math.sin(targetYaw) * spd, 0, Math.cos(targetYaw) * spd]);
    v.angvel.set([0, 0, 0]);
    return { found: true, targetKind: best.kind, distance: +bestDist.toFixed(3), pos };
  }

  public fullTelemetry() {
    const r = this.rally;
    const st = r.state();
    const v = r.g.actor ? r.g.actor.v : null;
    return {
      ...st,
      extra: v
        ? {
            forwardSpeed: v.forwardSpeed,
            beta: v.beta,
            yawRate: v.yawRate,
            steerAngle: v.steerAngle,
            throttle: v.throttle,
            brake: v.brake,
            handbrake: v.handbrake,
            boost: v.engine.boost,
            shifting: v.engine.shifting,
            wheelSlip: Array.from(v.wheels || []).map((w: any) => ({
              load: w.load,
              slipRatio: w.slipRatio,
              slipAngle: w.slipAngle,
              punctured: w.punctured,
            })),
          }
        : null,
    };
  }
}
