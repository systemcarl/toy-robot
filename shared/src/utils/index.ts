import { Robot } from '../types';

export function addVectors(a: [number, number], b: [number, number]) {
  return [a[0] + b[0], a[1] + b[1]] as [number, number];
}

export function vectorsEqual(a: [number, number], b: [number, number]) {
  if (a[0] !== b[0]) return false;
  if (a[1] !== b[1]) return false;
  return true;
}

export function rotate(
  a: [number, number],
  angle: number,
) {
  const cs = Math.cos(angle);
  const sn = Math.sin(angle);
  return [
    Math.round((a[0] * cs) - (a[1] * sn)),
    Math.round((a[0] * sn) + (a[1] * cs)),
  ] as [number, number];
}

export function canPlace(robot: Robot | null) {
  if (!robot) return false;
  for (const i of robot.position) {
    if ((i < 0) || (i >= 5)) return false;
  }
  return true;
}

export function canMove(prev: Robot | null, next: Robot | null) {
  if (!prev || !next) return false;
  if (!canPlace(next)) return false;
  if (vectorsEqual(prev.position, next.position)) {
    if (vectorsEqual(next.direction, rotate(prev.direction, 90))) return true;
    if (vectorsEqual(next.direction, rotate(prev.direction, -90))) return true;
  } else {
    if (vectorsEqual(
      addVectors(prev.position, prev.direction),
      next.position,
    )) return true;
  }
  return false;
}
