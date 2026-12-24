import assert from "node:assert/strict";
import test from "node:test";
import { GRID, besselZero, heightField } from "../src/scripts/membrane.ts";

test("drum wavenumbers match published Bessel zeros", () => {
  const known = [
    [0, 1, 2.4048],
    [0, 2, 5.5201],
    [1, 1, 3.8317],
    [8, 1, 12.2251],
    [12, 1, 16.6983],
  ];
  for (const [m, n, zero] of known) assert.ok(Math.abs(besselZero(m, n) - zero) < 1e-3, `J${m}`);
});

test("the drumhead is still at the rim and moving at the centre", () => {
  const field = heightField({ rings: 3, petals: 8, order: 1, mix: 1 });
  const middle = (GRID - 1) / 2;
  assert.ok(Math.abs(field[middle * GRID]) < 1e-3);
  assert.ok(Math.abs(field[middle * GRID + middle] - 1) < 1e-3);
});
