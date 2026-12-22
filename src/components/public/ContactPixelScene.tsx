import type { Theme } from '../../lib/types';

interface ContactPixelSceneProps {
  theme: Theme;
}

const NIGHT_STARS = [
  { x: 24, y: 12, d: '0.1s' },
  { x: 64, y: 20, d: '1.3s' },
  { x: 108, y: 8, d: '0.6s' },
  { x: 158, y: 22, d: '2.1s' },
  { x: 204, y: 10, d: '1.0s' },
  { x: 256, y: 18, d: '2.6s' },
  { x: 294, y: 12, d: '0.4s' },
];

export function ContactPixelScene({ theme }: ContactPixelSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Sunset scene (light theme) */}
      <div
        className="scene-layer absolute inset-0"
        style={{ opacity: theme === 'light' ? 1 : 0 }}
      >
        <svg
          viewBox="0 0 320 140"
          preserveAspectRatio="xMidYMax slice"
          shapeRendering="crispEdges"
          className="h-full w-full pixel-canvas-rendering"
        >
          <defs>
            <linearGradient id="contact-sunset-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--px-sunset-top)" />
              <stop offset="55%" stopColor="var(--px-sunset-mid)" />
              <stop offset="100%" stopColor="var(--px-sunset-low)" />
            </linearGradient>
          </defs>
          <rect width="320" height="140" fill="url(#contact-sunset-sky)" />
          {/* Low setting pixel sun */}
          <g transform="translate(142, 62)">
            <rect x="-8" y="-8" width="52" height="52" fill="var(--px-sunset-sun)" opacity="0.18" />
            <rect x="4" y="0" width="28" height="36" fill="var(--px-sunset-sun)" />
            <rect x="0" y="4" width="36" height="28" fill="var(--px-sunset-sun)" />
          </g>
          {/* Far ridge */}
          <polygon
            points="0,140 0,94 34,94 34,82 72,82 72,96 122,96 122,86 168,86 168,94 218,94 218,78 266,78 266,90 320,90 320,140"
            fill="var(--px-sunset-ridge-far)"
          />
          {/* Mid ridge */}
          <polygon
            points="0,140 0,108 46,108 46,98 94,98 94,110 146,110 146,102 200,102 200,112 252,112 252,96 320,96 320,140"
            fill="var(--px-sunset-ridge-mid)"
          />
          {/* Near ridge */}
          <polygon
            points="0,140 0,120 64,120 64,116 128,116 128,124 206,124 206,116 268,116 268,122 320,122 320,140"
            fill="var(--px-sunset-ridge-near)"
          />
          {/* Tiny glowing cabin on right ridge */}
          <g transform="translate(274, 110)">
            <rect x="2" y="0" width="8" height="3" fill="var(--px-sunset-ridge-near)" />
            <rect x="0" y="3" width="12" height="9" fill="var(--px-sunset-ridge-near)" />
            <rect x="3" y="6" width="3" height="3" fill="var(--px-sunset-sun)" />
          </g>
        </svg>
      </div>

      {/* Night scene (dark theme) */}
      <div
        className="scene-layer absolute inset-0"
        style={{ opacity: theme === 'dark' ? 1 : 0 }}
      >
        <svg
          viewBox="0 0 320 140"
          preserveAspectRatio="xMidYMax slice"
          shapeRendering="crispEdges"
          className="h-full w-full pixel-canvas-rendering"
        >
          <defs>
            <linearGradient id="contact-night-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--px-night-sky-top)" />
              <stop offset="68%" stopColor="var(--px-night-sky-mid)" />
              <stop offset="100%" stopColor="var(--px-night-horizon)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="320" height="140" fill="url(#contact-night-sky)" />
          {NIGHT_STARS.map((s, idx) => (
            <rect
              key={idx}
              x={s.x}
              y={s.y}
              width="2"
              height="2"
              fill="var(--px-star)"
              className="anim-twinkle"
              style={{ animationDelay: s.d }}
            />
          ))}
          {/* Moon */}
          <g transform="translate(244, 24)">
            <rect x="0" y="0" width="14" height="14" fill="var(--px-moon)" opacity="0.14" />
            <rect x="3" y="2" width="8" height="10" fill="var(--px-moon)" />
            <rect x="2" y="3" width="10" height="8" fill="var(--px-moon)" />
            <rect x="6" y="3" width="5" height="6" fill="var(--px-night-sky-top)" />
          </g>
          {/* Ridges */}
          <polygon
            points="0,140 0,98 42,98 42,84 86,84 86,98 134,98 134,88 186,88 186,96 232,96 232,80 280,80 280,94 320,94 320,140"
            fill="var(--px-night-mtn-far)"
          />
          <polygon
            points="0,140 0,114 68,114 68,104 128,104 128,116 196,116 196,106 260,106 260,118 320,118 320,140"
            fill="var(--px-night-mtn-near)"
          />
          {/* Cabin window glow */}
          <g transform="translate(274, 108)">
            <rect x="2" y="0" width="8" height="3" fill="var(--px-night-tree-dark)" />
            <rect x="0" y="3" width="12" height="9" fill="var(--px-night-tree-dark)" />
            <rect x="3" y="6" width="3" height="3" fill="var(--px-firefly)" />
          </g>
          {/* Subtle fireflies */}
          <rect x="44" y="122" width="2" height="2" fill="var(--px-firefly)" className="anim-firefly" />
          <rect
            x="166"
            y="126"
            width="2"
            height="2"
            fill="var(--px-firefly)"
            className="anim-firefly"
            style={{ animationDelay: '1.5s' }}
          />
          <rect
            x="238"
            y="120"
            width="2"
            height="2"
            fill="var(--px-firefly)"
            className="anim-firefly"
            style={{ animationDelay: '2.8s' }}
          />
        </svg>
      </div>

      {/* Measured scrim for crisp form/copy WCAG contrast */}
      <div
        className="absolute inset-0"
        style={{ background: 'var(--contact-scrim)' }}
      />
    </div>
  );
}
