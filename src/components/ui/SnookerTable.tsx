/**
 * A top-down snooker table drawn in SVG: 15 reds in the triangle and the six
 * colours on their spots. Used in place of a photo until the club supplies
 * real pictures of its own tables. It is drawn as snooker, not pool, on purpose.
 */
export default function SnookerTable({
  className = "",
  upright = false,
}: {
  className?: string;
  /** Turn the table on its end, for tall frames. */
  upright?: boolean;
}) {
  // Reds: a triangle of 15 behind the pink, apex towards the baulk end.
  const reds: { x: number; y: number }[] = [];
  const r = 7;
  const apexX = 282;
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i <= row; i++) {
      reds.push({ x: apexX + row * r * 1.75, y: 150 + (i - row / 2) * r * 2.05 });
    }
  }

  return (
    <svg
      viewBox={upright ? "0 0 300 400" : "0 0 400 300"}
      role="img"
      aria-label="Illustration of a snooker table with the reds racked"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="felt" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1f7a45" />
          <stop offset="100%" stopColor="#0b3a20" />
        </radialGradient>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>

      <rect width="400" height="400" fill="#050506" />
      <g transform={upright ? "translate(300 0) rotate(90)" : undefined}>
      {/* Cushion and bed */}
      <rect x="20" y="40" width="360" height="220" rx="10" fill="#3a1d10" />
      <rect x="34" y="54" width="332" height="192" rx="4" fill="url(#felt)" />
      <ellipse cx="200" cy="150" rx="190" ry="110" fill="url(#lamp)" />

      {/* Pockets */}
      {[
        [36, 56],
        [200, 52],
        [364, 56],
        [36, 244],
        [200, 248],
        [364, 244],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#050506" />
      ))}

      {/* Baulk line and the D */}
      <line x1="100" y1="54" x2="100" y2="246" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <path d="M100 120 A30 30 0 0 0 100 180" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

      {/* Colours on their spots */}
      <circle cx="100" cy="180" r={r} fill="#e8c21c" />
      <circle cx="100" cy="150" r={r} fill="#7a4a22" />
      <circle cx="100" cy="120" r={r} fill="#1f9d4a" stroke="#0b3a20" strokeWidth="1" />
      <circle cx="200" cy="150" r={r} fill="#1d4fd1" />
      <circle cx="267" cy="150" r={r} fill="#f08fb0" />
      <circle cx="352" cy="150" r={r} fill="#111" stroke="#333" strokeWidth="1" />

      {reds.map((b) => (
        <circle key={`${b.x}-${b.y}`} cx={b.x} cy={b.y} r={r} fill="#c8102e" />
      ))}

      {/* Cue ball in the D */}
      <circle cx="84" cy="138" r={r} fill="#f4f1e8" />
      </g>
    </svg>
  );
}
