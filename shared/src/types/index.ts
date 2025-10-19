export interface Robot {
  position: [number, number];
  direction: [number, number];
}

export function isRobot(robot: unknown): robot is Robot {
  if (!robot) return false;
  if (typeof robot !== 'object') return false;
  if (!('position' in robot)) return false;
  if (!('direction' in robot)) return false;

  if (!robot.position) return false;
  if (!Array.isArray(robot.position)) return false;
  if (!robot.position.length) return false;
  if (!robot.position.every(p => (typeof p === 'number')))
    return false;
  if (!robot.direction) return false;
  if (!Array.isArray(robot.direction)) return false;
  if (!robot.direction.length) return false;
  if (!robot.direction.every(d => (typeof d === 'number')))
    return false;

  return true;
}
