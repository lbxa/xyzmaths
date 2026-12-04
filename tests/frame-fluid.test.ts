import assert from "node:assert/strict";
import { test } from "node:test";
import { FrameFluid } from "../src/lib/frame-fluid";

function difference(a: Float32Array, b: Float32Array) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2;
  return Math.sqrt(sum / a.length);
}

test("opposite scroll impulses advect the same initial dye in different directions", () => {
  const down = new FrameFluid();
  const up = new FrameFluid();
  for (let i = 0; i < 30; i++) {
    down.step(1);
    up.step(-1);
  }
  assert.ok(difference(down.dye, up.dye) > 0.01);
});

test("stored circulation carries dye after release and repeated reversals keep it bounded", () => {
  const moving = new FrameFluid();
  for (let i = 0; i < 30; i++) moving.step(1);
  const released = moving.dye.slice();
  const still = new FrameFluid();
  still.dye.set(released);
  moving.step(0);
  still.step(0);
  assert.ok(difference(moving.dye, released) > 2 * difference(still.dye, released));
  for (let i = 0; i < 240; i++) moving.step(i % 60 < 30 ? -1 : 1);
  assert.ok(moving.dye.every(value => value >= 0 && value <= 1));
});
