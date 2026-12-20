/** Room around the button for droplets to fly in, in px. */
export const SPILL_PAD = 64;

const GRAVITY = 0.075;
const RIM_GRAVITY = 0.0006;
const MAX_DROPS = 36;
const COLORS = ['#3366ff', '#3366ff', '#4d7cff', '#7a9cff'];

type Drop = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  age: number;
  life: number;
  color: string;
  /** Set while the drop is still running down the rim; angles are measured from the top of the circle. */
  rim: { side: number; angle: number; speed: number; release: number } | null;
};

const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Droplets boiling over the rim of a round button. Some are thrown off the top and fall in an arc, others bead on the
 * rim, run down the side and drip off. Coordinates are relative to the centre of the button.
 */
export const createSpill = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext('2d');
  let drops: Drop[] = [];
  let radius = 0;
  let half = 0;
  let dpr = 1;

  const base = (r: number) => ({
    r,
    age: 0,
    life: between(48, 74),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  });

  const splash = () => {
    const angle = between(-1.1, 1.1);
    const r = between(1.8, 4.2);
    const speed = between(0.8, 1.7);
    drops.push({
      ...base(r),
      x: Math.sin(angle) * (radius - r),
      y: -Math.cos(angle) * (radius - r),
      vx: Math.sin(angle) * speed * 0.7 + between(-0.2, 0.2),
      vy: -Math.cos(angle) * speed - 0.45,
      rim: null,
    });
  };

  const runner = (side = Math.random() < 0.5 ? -1 : 1) => {
    drops.push({
      ...base(between(3.2, 5)),
      x: 0,
      y: -radius,
      vx: 0,
      vy: 0,
      rim: { side, angle: between(0.2, 0.6), speed: 0.004, release: between(1.7, 2.2) },
    });
  };

  const move = (drop: Drop) => {
    drop.age += 1;
    const { rim } = drop;
    if (!rim) {
      drop.vy += GRAVITY;
      drop.x += drop.vx;
      drop.y += drop.vy;
      return;
    }
    rim.speed += Math.sin(rim.angle) * RIM_GRAVITY;
    rim.angle += rim.speed;
    const orbit = radius + drop.r * 0.5;
    drop.x = rim.side * Math.sin(rim.angle) * orbit;
    drop.y = -Math.cos(rim.angle) * orbit;
    drop.vx = rim.side * Math.cos(rim.angle) * rim.speed * orbit;
    drop.vy = Math.sin(rim.angle) * rim.speed * orbit;
    if (rim.angle > rim.release) {
      drop.rim = null;
      drop.age = 10;
      drop.life = 42;
    }
  };

  return {
    resize: (buttonSize: number) => {
      radius = buttonSize / 2;
      half = radius + SPILL_PAD;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(half * 2 * dpr);
      canvas.height = Math.round(half * 2 * dpr);
    },

    /** The first spill, the moment the liquid reaches the top. */
    burst: () => {
      for (let i = 0; i < 4; i++) splash();
      runner(-1);
      runner(1);
    },

    /** Advances one frame. `heat` runs from 0 to 1, and more heat throws more droplets. */
    step: (heat: number) => {
      if (heat > 0.05 && drops.length < MAX_DROPS) {
        if (Math.random() < 0.03 + heat * 0.07) splash();
        if (Math.random() < 0.01 + heat * 0.016) runner();
      }
      drops.forEach(move);
      drops = drops.filter((drop) => drop.rim || (drop.age < drop.life && drop.y < half));
    },

    draw: () => {
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (drops.length === 0) return;

      // Only paint outside the circle, so droplets come out from behind the rim and never cross the label.
      ctx.setTransform(dpr, 0, 0, dpr, half * dpr, half * dpr);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-half, -half, half * 2, half * 2);
      ctx.arc(0, 0, radius - 1, 0, Math.PI * 2);
      ctx.clip('evenodd');
      drops.forEach((drop) => {
        const grow = Math.min(1, drop.age / 8);
        const fade = drop.rim ? 1 : Math.min(1, (drop.life - drop.age) / 20);
        const edge = Math.min(1, (half - Math.max(Math.abs(drop.x), Math.abs(drop.y))) / 18);
        const stretch = Math.min(1.5, 1 + Math.hypot(drop.vx, drop.vy) * 0.1);
        ctx.globalAlpha = Math.max(0, Math.min(fade, edge));
        ctx.fillStyle = drop.color;
        ctx.beginPath();
        ctx.ellipse(
          drop.x,
          drop.y,
          drop.r * grow * stretch,
          (drop.r * grow) / Math.sqrt(stretch),
          Math.atan2(drop.vy, drop.vx),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      });
      ctx.restore();
    },

    isEmpty: () => drops.length === 0,
  };
};
