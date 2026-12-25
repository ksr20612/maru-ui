export interface RadialSlice {
  /** 0부터 시작하는 조각 인덱스 */
  index: number;
  /** 조각 중심 각도. 12시 방향이 0°, 시계 방향이 양수 */
  centerAngle: number;
  /** 조각 시작 각도(간격 포함). centerAngle보다 작을 수 있음 */
  startAngle: number;
  /** 조각 끝 각도(간격 포함). startAngle + sweep */
  endAngle: number;
  /** 간격을 뺀 조각의 각도 폭 */
  sweep: number;
}

export interface RadialPoint {
  x: number;
  y: number;
}
