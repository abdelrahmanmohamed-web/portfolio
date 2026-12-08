import type { CSSProperties } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  tier: "primary" | "secondary";
  twinkle: boolean;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

const STAR_COUNT = 111;

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function getStarColor(r: number): string {
  if (r < 0.2) return "#dbeafe";
  if (r < 0.35) return "#fef3c7";
  return "#ffffff";
}

const STARS: Star[] = Array.from({ length: STAR_COUNT }, (_, index) => {
  const id = index + 1;
  const r1 = seeded(id);
  const r2 = seeded(id + 101);
  const r3 = seeded(id + 211);
  const r4 = seeded(id + 307);
  const r5 = seeded(id + 409);

  const y = Number((r2 ** 1.15 * 96 + 2).toFixed(2));
  const x = Number((r1 * 98 + 1).toFixed(2));
  const size = r3 > 0.82 ? 3 : r3 > 0.4 ? 2 : 1.5;
  const tier: Star["tier"] = index < 28 ? "primary" : "secondary";
  const twinkle = r4 < 0.35;

  return {
    id,
    x,
    y,
    size,
    tier,
    twinkle,
    duration: Number((2.6 + r5 * 3.2).toFixed(2)),
    delay: Number((r3 * 4.5).toFixed(2)),
    opacity: Number((0.55 + r4 * 0.45).toFixed(2)),
    color: getStarColor(r5),
  };
});

export function SkyStars() {
  return (
    <div
      aria-hidden="true"
      className="sky-stars pointer-events-none fixed inset-x-0 top-0 z-0 h-1/2 overflow-hidden"
    >
      {STARS.map((star) => (
        <span
          key={star.id}
          data-tier={star.tier}
          data-twinkle={star.twinkle ? "true" : "false"}
          className="sky-star"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              "--star-color": star.color,
              "--star-opacity": star.opacity,
              "--star-duration": `${star.duration}s`,
              "--star-delay": `-${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
