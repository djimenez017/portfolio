const ACCENT = "#ed6f07";

function mulberry32(seed) {
  let a = seed;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value) {
  return Math.round(value * 10) / 10;
}

function makeBurst(seed) {
  const rand = mulberry32(seed);
  const cx = 500;
  const cy = 500;
  const radius = 380;
  const dots = [];
  const count = 260;

  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    const falloff = Math.pow(rand(), 0.45);
    const lobe =
      0.7 +
      Math.sin(theta * 4 + seed) * 0.16 +
      Math.sin(theta * 9 + seed * 0.3) * 0.07;
    const dist = falloff * radius * lobe;
    const roll = rand();
    let size;
    let opacity;

    if (roll > 0.96) {
      size = 9 + rand() * 6;
      opacity = 0.32 + rand() * 0.14;
    } else if (roll > 0.82) {
      size = 4.5 + rand() * 3;
      opacity = 0.22 + rand() * 0.14;
    } else {
      size = 2.2 + rand() * 2.2;
      opacity = 0.16 + rand() * 0.14;
    }

    dots.push({
      x: round(cx + Math.cos(theta) * dist),
      y: round(cy + Math.sin(theta) * dist * (0.82 + rand() * 0.2)),
      r: round(size),
      o: round(opacity * (0.55 + (1 - falloff) * 0.45)),
    });
  }

  for (let i = 0; i < 8; i++) {
    const theta = rand() * Math.PI * 2;
    const dist = radius * (0.78 + rand() * 0.4);
    const x = cx + Math.cos(theta) * dist;
    const y = cy + Math.sin(theta) * dist * 0.86;
    const cluster = 4 + Math.floor(rand() * 5);

    for (let j = 0; j < cluster; j++) {
      dots.push({
        x: round(x + (rand() - 0.5) * 22),
        y: round(y + (rand() - 0.5) * 22),
        r: round(2.4 + rand() * 2.8),
        o: round(0.18 + rand() * 0.14),
      });
    }
  }

  return dots;
}

const marks = [
  {
    className:
      "absolute -left-[4%] -top-[6%] h-[28vw] w-[28vw] max-h-[360px] max-w-[360px]",
    dots: makeBurst(11),
  },
  {
    className:
      "absolute -right-[5%] top-[4%] h-[22vw] w-[22vw] max-h-[280px] max-w-[280px]",
    dots: makeBurst(29),
  },
  {
    className:
      "absolute -bottom-[6%] -left-[3%] h-[26vw] w-[26vw] max-h-[320px] max-w-[320px]",
    dots: makeBurst(47),
  },
  {
    className:
      "absolute -right-[3%] bottom-[6%] h-[20vw] w-[20vw] max-h-[250px] max-w-[250px]",
    dots: makeBurst(83),
  },
];

export default function SprayCanvas() {
  return (
    <div
      aria-hidden="true"
      className="spray-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-80"
    >
      {marks.map((mark) => (
        <svg
          key={mark.className}
          viewBox="0 0 1000 1000"
          className={mark.className}
        >
          {mark.dots.map((dot, index) => (
            <circle
              key={index}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={ACCENT}
              opacity={dot.o}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
