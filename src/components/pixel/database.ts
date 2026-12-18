export type PixelKind = 'edge' | 'top' | 'body' | 'led' | 'slot';
export type Pixel = { i: number; j: number; kind: PixelKind };

export const DB_COLS = 30;
export const DB_ROWS = 34;

const CX = 15;
const RX = 12.5;
const RY = 3.6;
const TOP = 5;
const BOTTOM = 28;
const BANDS = [12.8, 20.6];
const LED_ROWS = [10, 18, 25];

const inEllipse = (x: number, y: number, cy: number, rx = RX, ry = RY) =>
  ((x - CX) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const inShape = (x: number, y: number) =>
  (Math.abs(x - CX) <= RX && y >= TOP && y <= BOTTOM) || inEllipse(x, y, TOP) || inEllipse(x, y, BOTTOM);
const onRing = (x: number, y: number, cy: number) => inEllipse(x, y, cy) && !inEllipse(x, y, cy, RX - 1.15, RY - 0.95);

/** A pixel-art database cylinder: three stacked platters, each with activity lights and a drive slot. */
export const databasePixels: Pixel[] = (() => {
  const pixels: Pixel[] = [];
  for (let j = 0; j < DB_ROWS; j++) {
    for (let i = 0; i < DB_COLS; i++) {
      const x = i + 0.5;
      const y = j + 0.5;
      if (!inShape(x, y)) continue;
      const boundary = !inShape(x - 1, y) || !inShape(x + 1, y) || !inShape(x, y - 1) || !inShape(x, y + 1);
      let kind: PixelKind = 'body';
      if (boundary || onRing(x, y, TOP) || BANDS.some((cy) => y >= cy && onRing(x, y, cy))) kind = 'edge';
      else if (inEllipse(x, y, TOP)) kind = 'top';
      else if (LED_ROWS.includes(j) && (i === 5 || i === 7)) kind = 'led';
      else if (LED_ROWS.includes(j) && i >= 14 && i <= 23) kind = 'slot';
      pixels.push({ i, j, kind });
    }
  }
  return pixels;
})();

export const pixelStyle: Record<PixelKind, { rgb: string; alpha: number }> = {
  edge: { rgb: '236,237,238', alpha: 0.92 },
  top: { rgb: '77,124,255', alpha: 0.5 },
  body: { rgb: '236,237,238', alpha: 0.07 },
  slot: { rgb: '236,237,238', alpha: 0.28 },
  led: { rgb: '77,124,255', alpha: 1 },
};
