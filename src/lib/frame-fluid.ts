const columns = 160;
const rows = 80;
const cells = columns * rows;
const stepSeconds = 1 / 30;
const viscosity = 1.2; // grid cells squared per second
const drag = Math.exp(-1.65 * stepSeconds);

function gaussian(x: number, y: number, centerX: number, centerY: number, radius: number) {
  const dx = x - centerX * columns;
  const dy = y - centerY * rows;
  return Math.exp(-(dx * dx + dy * dy) / (2 * radius * radius));
}

function sample(field: Float32Array, i: number, fx: number, fy: number) {
  const top = field[i] + fx * (field[i + 1] - field[i]);
  const bottom = field[i + columns] + fx * (field[i + columns + 1] - field[i + columns]);
  return top + fy * (bottom - top);
}

/** Two-dimensional incompressible flow in the moving pool's local coordinates. */
export class FrameFluid {
  readonly dye = new Float32Array(cells);
  readonly layer = new Float32Array(cells);
  private readonly freshDye = new Float32Array(cells);
  private readonly freshLayer = new Float32Array(cells);
  private readonly transportedDye = new Float32Array(cells);
  private readonly transportedLayer = new Float32Array(cells);
  private readonly vorticity = new Float32Array(cells);
  private readonly transportedVorticity = new Float32Array(cells);
  private readonly stream = new Float32Array(cells);
  private readonly stirring = new Float32Array(cells);
  private readonly scrollTorque = new Float32Array(cells);

  constructor() {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const i = y * columns + x;
        const u = x / (columns - 1) - 0.5;
        const v = y / (rows - 1) - 0.5;
        // Start with folds of pigment. Subsequent frames transport this material.
        const fold = 9 * v + 5 * u + 1.7 * Math.sin(7 * u - 2 * v);
        this.freshDye[i] = Math.max(0, Math.min(1,
          0.5 + 0.65 * u + 0.17 * Math.sin(fold) + 0.09 * Math.sin(1.8 * fold + 7 * u)));
        // A second material coordinate labels thin, lighter sheets within the dye.
        this.freshLayer[i] = 8 * v + 0.82 * Math.sin(8 * u + 1.4 * v) + 0.37 * Math.sin(17 * u - 4 * v);
        this.stirring[i] = 0.85 * (gaussian(x, y, 0.37, 0.51, 8) - gaussian(x, y, 0.64, 0.48, 7));
        // Opposite torques on either side of the centerline drive a tangential jet.
        this.scrollTorque[i] = 42 * (gaussian(x, y, 0.32, 0.58, 5) - gaussian(x, y, 0.37, 0.42, 6))
          + 46 * (gaussian(x, y, 0.49, 0.52, 3.3) - gaussian(x, y, 0.52, 0.44, 3.7))
          + 34 * (gaussian(x, y, 0.65, 0.62, 7) - gaussian(x, y, 0.69, 0.45, 5));
      }
    }
    this.dye.set(this.freshDye);
    this.transportedDye.set(this.freshDye);
    this.layer.set(this.freshLayer);
    this.transportedLayer.set(this.freshLayer);
  }

  step(scroll: number) {
    const { stream, vorticity, dye, layer, transportedVorticity, transportedDye, transportedLayer } = this;
    // Relax ∇²ψ = −ω, starting from the last solution. Constant ψ on the
    // boundary gives zero normal flow. Its perpendicular gradient gives velocity.
    for (let sweep = 0; sweep < 5; sweep++) {
      for (let y = 1; y < rows - 1; y++) {
        for (let i = y * columns + 1, end = (y + 1) * columns - 1; i < end; i++) {
          const mean = (stream[i - 1] + stream[i + 1] + stream[i - columns] + stream[i + columns] + vorticity[i]) / 4;
          stream[i] += 1.65 * (mean - stream[i]);
        }
      }
    }

    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < columns - 1; x++) {
        const i = y * columns + x;
        const vx = (stream[i + columns] - stream[i - columns]) / 2;
        const vy = (stream[i - 1] - stream[i + 1]) / 2;
        // Backtrace dye and vorticity through the same velocity field.
        const sx = Math.max(0.5, Math.min(columns - 1.5, x - stepSeconds * vx));
        const sy = Math.max(0.5, Math.min(rows - 1.5, y - stepSeconds * vy));
        const left = Math.floor(sx);
        const top = Math.floor(sy);
        const source = top * columns + left;
        transportedVorticity[i] = sample(vorticity, source, sx - left, sy - top);
        transportedDye[i] = sample(dye, source, sx - left, sy - top);
        transportedLayer[i] = sample(layer, source, sx - left, sy - top);
      }
    }

    for (let y = 1; y < rows - 1; y++) {
      for (let i = y * columns + 1, end = (y + 1) * columns - 1; i < end; i++) {
        const spin = transportedVorticity[i];
        const laplacian = transportedVorticity[i - 1] + transportedVorticity[i + 1]
          + transportedVorticity[i - columns] + transportedVorticity[i + columns] - 4 * spin;
        const torque = this.stirring[i] + scroll * this.scrollTorque[i];
        vorticity[i] = drag * (spin + stepSeconds * (viscosity * laplacian + torque));
        // A weak dye supply keeps the ribbons distinct during long reading sessions.
        dye[i] = transportedDye[i] + 0.16 * stepSeconds * (this.freshDye[i] - transportedDye[i]);
        layer[i] = transportedLayer[i] + 0.16 * stepSeconds * (this.freshLayer[i] - transportedLayer[i]);
      }
    }
  }
}

const layerLevels = 128;

function shadeDye(pigments: Uint8ClampedArray) {
  const rgba = new Uint8ClampedArray(256 * layerLevels * 4);
  for (let layer = 0; layer < layerLevels; layer++) {
    const phase = layer / layerLevels;
    const crest = Math.exp(-(((phase - 0.45) / 0.095) ** 2));
    const trough = Math.exp(-(((phase - 0.28) / 0.14) ** 2));
    const highlight = 0.47 * crest;
    const shade = (1 - 0.28 * trough) * (1 - highlight);
    for (let dye = 0; dye < 256; dye++) {
      const color = 4 * Math.min(255, Math.round(dye + 12 * crest));
      const pixel = 4 * (dye * layerLevels + layer);
      for (let channel = 0; channel < 3; channel++) {
        rgba[pixel + channel] = pigments[color + channel] * shade + 255 * highlight;
      }
      rgba[pixel + 3] = 255;
    }
  }
  return new Uint32Array(rgba.buffer);
}

export function createFrameFluid(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;

  // Let the browser resolve the design tokens once into a pigment lookup table.
  canvas.width = 256;
  canvas.height = 1;
  const colors = getComputedStyle(canvas);
  const palette = context.createLinearGradient(0, 0, 256, 0);
  for (const [at, color] of [
    [0, "cobalt"], [0.15, "teal"], [0.25, "mint"], [0.33, "teal"], [0.46, "cobalt"],
    [0.56, "violet"], [0.66, "coral"], [0.73, "amber"], [0.84, "coral"], [1, "violet"],
  ] as const) {
    palette.addColorStop(at, colors.getPropertyValue("--frame-" + color).trim());
  }
  context.fillStyle = palette;
  context.fillRect(0, 0, 256, 1);
  let pigments: Uint8ClampedArray;
  try {
    pigments = context.getImageData(0, 0, 256, 1).data;
  } catch {
    // The CSS pool stays visible if the browser blocks canvas readback.
    return;
  }

  canvas.width = columns;
  canvas.height = rows;
  const image = context.createImageData(columns, rows);
  const pixels = new Uint32Array(image.data.buffer);
  const shades = shadeDye(pigments);
  const fluid = new FrameFluid();
  const paint = () => {
    for (let i = 0; i < cells; i++) {
      const dye = Math.round(255 * fluid.dye[i]);
      const phase = fluid.layer[i] - Math.floor(fluid.layer[i]);
      pixels[i] = shades[dye * layerLevels + Math.floor(phase * layerLevels)];
    }
    context.putImageData(image, 0, 0);
  };
  paint();
  canvas.hidden = false;
  let accumulated = 0;
  return (elapsed: number, scroll: number) => {
    // A slow frame can catch up three ticks without accumulating a backlog.
    accumulated = Math.min(accumulated + elapsed, 3 * stepSeconds);
    if (accumulated < stepSeconds) return;
    while (accumulated >= stepSeconds) {
      fluid.step(scroll);
      accumulated -= stepSeconds;
    }
    paint();
  };
}
