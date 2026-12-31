import raw from './referenceData.json';
import type { CarId, ConditionId, CourseId } from '../core/types';

export interface CourseMeta {
  id: CourseId;
  name: string;
  country: string;
  region: string;
  surface: string;
  about: string;
  length: number;
  splitsAt: number[];
  conditions: Record<
    string,
    { id: string; name: string; clock: number; temp: number; sky: string; night: number; mist: number }
  >;
}

export interface RivalDriver {
  id: string;
  num: number;
  driver: string;
  nat: string;
  co: string;
  coNat: string;
  car: CarId;
  about: string;
  pace: number;
  spread: number;
  risk: number;
  gravel: number;
  snow: number;
  night: number;
  mist: number;
}

export const COURSES = raw.courses as unknown as Record<CourseId, CourseMeta>;
export const COURSE_IDS = Object.keys(raw.courses) as CourseId[];
export const WEEKEND_STAGE_SPECS = raw.weekendStages;
export const CAR_NAMES = raw.carNames as Record<CarId, string>;
export const RIVAL_DRIVERS = raw.rivals as RivalDriver[];
export const CAR_SPECS = raw.carSpecs;
export const TYRE_COMPOUNDS = raw.tyreCompounds;
export const KEY_BINDINGS = raw.keyBindings as Record<string, string>;
export const LIVERIES_BY_CAR = raw.liveriesByCar as Record<CarId, Array<{ id: string; name?: string }>>;

export function validConditions(course: CourseId): ConditionId[] {
  return COURSE_IDS.includes(course) ? (Object.keys(COURSES[course].conditions) as ConditionId[]) : [];
}
