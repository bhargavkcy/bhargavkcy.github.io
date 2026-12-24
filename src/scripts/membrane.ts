/** Standing waves on a circular drumhead of radius 1, clamped at the rim. */

/** Bessel function J_m(x), from its integral form. */
export function bessel(m: number, x: number): number {
  const steps = 64;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const t = ((i + 0.5) * Math.PI) / steps;
    sum += Math.cos(m * t - x * Math.sin(t));
  }
  return sum / steps;
}

/** The nth positive x where J_m(x) = 0: the wavenumbers a drum of radius 1 allows. */
export function besselZero(m: number, n: number): number {
  let x = m + 0.5; // the first zero of J_m always lies beyond m
  for (let found = 0; ; x += 0.1) {
    if (bessel(m, x) * bessel(m, x + 0.1) > 0 || ++found < n) continue;
    let low = x;
    let high = x + 0.1;
    for (let i = 0; i < 40; i++) {
      const mid = (low + high) / 2;
      if (bessel(m, low) * bessel(m, mid) <= 0) high = mid;
      else low = mid;
    }
    return (low + high) / 2;
  }
}

/** `rings` concentric waves, bent by a wave with `petals`-fold symmetry. */
export interface Figure {
  rings: number;
  petals: number;
  order: number;
  mix: number;
}

export const GRID = 257;

/** Height of the drumhead over the square [-1, 1]², row by row. */
export function heightField({ rings, petals, order, mix }: Figure): Float32Array {
  const ringK = besselZero(0, rings);
  const petalK = besselZero(petals, order);
  // Both waves depend on radius alone, so tabulate them once instead of per cell.
  const samples = 512;
  const ring = Array.from({ length: samples + 1 }, (_, i) => bessel(0, (ringK * i) / samples));
  const petal = Array.from({ length: samples + 1 }, (_, i) =>
    bessel(petals, (petalK * i) / samples),
  );

  const field = new Float32Array(GRID * GRID);
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const x = (col / (GRID - 1)) * 2 - 1;
      const y = (row / (GRID - 1)) * 2 - 1;
      const i = Math.round(Math.min(1, Math.hypot(x, y)) * samples);
      field[row * GRID + col] = ring[i] + mix * petal[i] * Math.cos(petals * Math.atan2(x, -y));
    }
  }
  return field;
}
