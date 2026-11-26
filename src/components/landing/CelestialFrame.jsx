const STAR =
  "M0 -1 C0.07 -0.3 0.3 -0.07 1 0 C0.3 0.07 0.07 0.3 0 1 C-0.07 0.3 -0.3 0.07 -1 0 C-0.3 -0.07 -0.07 -0.3 0 -1 Z";

// Specks of the logo's distressed texture, scattered around the orbit.
const SPECKS = [
  { x: 92.5, y: 61.4, r: 0.34, delay: "0s", duration: "9s" },
  { x: 83.7, y: 78.3, r: 0.26, delay: "-2.4s", duration: "11s" },
  { x: 68.6, y: 89.9, r: 0.3, delay: "-5.1s", duration: "8.5s" },
  { x: 46.2, y: 93.8, r: 0.22, delay: "-1.2s", duration: "10s" },
  { x: 21.7, y: 83.7, r: 0.32, delay: "-6.6s", duration: "12s" },
  { x: 8.6, y: 65, r: 0.24, delay: "-3.3s", duration: "9.5s" },
  { x: 6.7, y: 42.4, r: 0.3, delay: "-7.8s", duration: "10.5s" },
  { x: 14, y: 24.7, r: 0.22, delay: "-0.8s", duration: "8s" },
  { x: 31.4, y: 10.1, r: 0.34, delay: "-4.4s", duration: "11.5s" },
  { x: 53.8, y: 6.2, r: 0.26, delay: "-2.9s", duration: "9.2s" },
  { x: 78.3, y: 16.3, r: 0.3, delay: "-6.1s", duration: "10.8s" },
  { x: 91.4, y: 35, r: 0.22, delay: "-3.9s", duration: "8.8s" },
];

export default function CelestialFrame() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full text-ink"
    >
      <defs>
        <path id="zyx-spark" d={STAR} />
      </defs>

      {/* orbit crossing behind the logo */}
      <g className="orbit-spin">
        <ellipse
          cx="50"
          cy="50"
          rx="47"
          ry="12.5"
          stroke="currentColor"
          strokeWidth="0.22"
          opacity="0.2"
          strokeDasharray="3 1.6"
        />
      </g>

      {/* primary ring, drawn in on load */}
      <circle
        className="ring-draw"
        pathLength="1"
        cx="50"
        cy="50"
        r="41"
        stroke="currentColor"
        strokeWidth="0.3"
        opacity="0.45"
      />

      {/* distressed outer pass, drifting the other way */}
      <g className="orbit-spin-reverse">
        <circle
          className="ring-fade"
          cx="50"
          cy="50"
          r="41.7"
          stroke="currentColor"
          strokeWidth="0.16"
          strokeDasharray="0.45 2.2"
        />
      </g>

      <circle
        className="ring-draw ring-draw-slow"
        pathLength="1"
        cx="50"
        cy="50"
        r="44.2"
        stroke="currentColor"
        strokeWidth="0.12"
        opacity="0.14"
      />

      {/* four-point stars */}
      <g fill="currentColor" stroke="none">
        <g transform="translate(50 8.2) scale(3.1 7.4)">
          <use href="#zyx-spark" className="star-pulse" />
        </g>
        <g transform="translate(50 91.8) scale(3.1 7.4)">
          <use href="#zyx-spark" className="star-pulse" style={{ animationDelay: "-3.7s" }} />
        </g>
        <use href="#zyx-spark" transform="translate(6.4 50) scale(3.4)" className="star-twinkle-slow" />
        <use
          href="#zyx-spark"
          transform="translate(93.6 50) scale(3.4)"
          className="star-twinkle-slow"
          style={{ animationDelay: "-5.4s" }}
        />
        <use
          href="#zyx-spark"
          transform="translate(23 22) scale(1.1)"
          className="star-twinkle-slow zyx-spark-sm"
          style={{ animationDelay: "-2s" }}
        />
        <use
          href="#zyx-spark"
          transform="translate(77 78) scale(1.1)"
          className="star-twinkle-slow zyx-spark-sm"
          style={{ animationDelay: "-7.5s" }}
        />
      </g>

      {/* distressed specks */}
      <g fill="currentColor" stroke="none">
        {SPECKS.map((speck) => (
          <circle
            key={`${speck.x}-${speck.y}`}
            cx={speck.x}
            cy={speck.y}
            r={speck.r}
            className="particle"
            style={{ animationDelay: speck.delay, animationDuration: speck.duration }}
          />
        ))}
      </g>

      {/* diagonal rays off the top and bottom stars */}
      <g stroke="currentColor" strokeWidth="0.16" opacity="0.35" strokeLinecap="round">
        <line x1="47.4" y1="5.2" x2="42.4" y2="1.2" />
        <line x1="52.6" y1="5.2" x2="57.6" y2="1.2" />
        <line x1="47.4" y1="94.8" x2="42.4" y2="98.8" />
        <line x1="52.6" y1="94.8" x2="57.6" y2="98.8" />
      </g>
    </svg>
  );
}