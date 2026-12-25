export interface ClockTimeValue {
  /** 0–23 */
  hour: number;
  /** 0–59 */
  minute: number;
}

export type ClockHand = 'hour' | 'minute';

export type ClockPeriod = 'am' | 'pm';

export type ClockRing = 'outer' | 'inner';

export interface ClockNumber {
  /** 시계판에 표시되는 값 */
  value: number;
  /** 이 숫자가 가리키는 24시간제 시 */
  hour24: number;
  ring: ClockRing;
  /** 12시 방향부터 시계 방향 인덱스 (0–11) */
  index: number;
}
