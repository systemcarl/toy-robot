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

export function canPlace(position: [number, number]) {
  for (const i of position) {
    if ((i < 0) || (i >= 5)) return false;
  }
  return true;
}
