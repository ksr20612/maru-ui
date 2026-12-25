export * from './momentum/momentum.types';
export { default as calculateVelocity } from './momentum/calculateVelocity/calculateVelocity';
export { default as getSnapIndex } from './momentum/getSnapIndex/getSnapIndex';
export { default as getClampedPosition } from './momentum/getClampedPosition/getClampedPosition';
export { default as getNextIndexByKey } from './momentum/getNextIndexByKey/getNextIndexByKey';
export {
  default as stepMomentum,
  type StepMomentumConfig,
  type StepMomentumState,
} from './momentum/stepMomentum/stepMomentum';
export { default as decideSnap, type DecideSnapConfig } from './momentum/decideSnap/decideSnap';
export { default as MomentumEngine } from './momentum/momentumEngine';

export type {
  ClockHand,
  ClockNumber,
  ClockPeriod,
  ClockRing,
  ClockTimeValue,
} from './clock/clock.types';
export { default as normalizeAngle } from './clock/normalizeAngle/normalizeAngle';
export { default as normalizeClockTime } from './clock/normalizeClockTime/normalizeClockTime';
export { default as snapMinute } from './clock/snapMinute/snapMinute';
export { default as getClockAngle } from './clock/getClockAngle/getClockAngle';
export {
  default as getSignedAngleDelta,
  type GetSignedAngleDeltaOptions,
} from './clock/getSignedAngleDelta/getSignedAngleDelta';
export {
  default as applyMinuteRotation,
  type ApplyMinuteRotationOptions,
} from './clock/applyMinuteRotation/applyMinuteRotation';
export { default as toHour12, type Hour12Value } from './clock/toHour12/toHour12';
export { default as toHour24, type ToHour24Options } from './clock/toHour24/toHour24';
export {
  default as getClockHandAngles,
  type ClockHandAngles,
} from './clock/getClockHandAngles/getClockHandAngles';
export {
  default as getHourFromAngle,
  type GetHourFromAngleOptions,
} from './clock/getHourFromAngle/getHourFromAngle';
export {
  default as getMinuteFromAngle,
  type GetMinuteFromAngleOptions,
} from './clock/getMinuteFromAngle/getMinuteFromAngle';
export {
  default as isInnerClockRing,
  type IsInnerClockRingOptions,
} from './clock/isInnerClockRing/isInnerClockRing';
export {
  default as getClockNumbers,
  type GetClockNumbersOptions,
} from './clock/getClockNumbers/getClockNumbers';
export {
  default as resolveClockValueFromPointer,
  type ResolveClockValueFromPointerOptions,
} from './clock/resolveClockValueFromPointer/resolveClockValueFromPointer';
export {
  default as getNextClockValueByKey,
  type GetNextClockValueByKeyOptions,
} from './clock/getNextClockValueByKey/getNextClockValueByKey';
export { type GetClockAngleOptions } from './clock/getClockAngle/getClockAngle';
export { type SnapMinuteOptions } from './clock/snapMinute/snapMinute';
