import type { Theme } from '../../lib/types';

interface PixelValleySceneProps {
  theme: Theme;
  parallaxX: number; // -1 to 1
  parallaxY: number; // -1 to 1
  scrollOffset: number; // px
}

const STARS = [
  { x: 18, y: 14, s: 2, d: '0s' },
  { x: 42, y: 26, s: 1, d: '0.7s' },
  { x: 68, y: 10, s: 2, d: '1.2s' },
  { x: 95, y: 34, s: 1, d: '2.1s' },
  { x: 118, y: 16, s: 1, d: '0.4s' },
  { x: 148, y: 22, s: 2, d: '1.8s' },
  { x: 174, y: 8, s: 1, d: '2.5s' },
  { x: 204, y: 28, s: 1, d: '0.9s' },
  { x: 226, y: 12, s: 2, d: '1.4s' },
  { x: 252, y: 30, s: 1, d: '2.9s' },
  { x: 278, y: 16, s: 2, d: '0.2s' },
  { x: 304, y: 24, s: 1, d: '1.6s' },
  { x: 32, y: 48, s: 1, d: '1.1s' },
  { x: 84, y: 54, s: 1, d: '2.3s' },
  { x: 132, y: 46, s: 1, d: '0.5s' },
  { x: 192, y: 44, s: 1, d: '2.7s' },
  { x: 238, y: 52, s: 1, d: '1.5s' },
  { x: 292, y: 42, s: 1, d: '0.8s' },
  { x: 56, y: 40, s: 2, d: '3.0s' },
  { x: 266, y: 58, s: 1, d: '2.0s' },
];

const FIREFLIES = [
  { x: 38, y: 148, d: '0s' },
  { x: 74, y: 158, d: '1.4s' },
  { x: 112, y: 152, d: '2.8s' },
  { x: 146, y: 160, d: '0.6s' },
  { x: 198, y: 156, d: '1.9s' },
  { x: 232, y: 146, d: '3.1s' },
  { x: 268, y: 154, d: '0.9s' },
  { x: 294, y: 144, d: '2.2s' },
];

function PixelTree({
  x,
  y,
  scale = 1,
  darkColor,
  midColor,
}: {
  x: number;
  y: number;
  scale?: number;
  darkColor: string;
  midColor: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Trunk */}
      <rect x="4" y="18" width="2" height="5" fill={darkColor} />
      {/* Layered stepped pine */}
      <rect x="4" y="0" width="2" height="3" fill={midColor} />
      <rect x="2" y="3" width="6" height="3" fill={midColor} />
      <rect x="1" y="6" width="8" height="3" fill={darkColor} />
      <rect x="2" y="6" width="3" height="3" fill={midColor} />
      <rect x="0" y="9" width="10" height="4" fill={darkColor} />
      <rect x="1" y="9" width="4" height="3" fill={midColor} />
      <rect x="-1" y="13" width="12" height="5" fill={darkColor} />
      <rect x="0" y="13" width="5" height="4" fill={midColor} />
    </g>
  );
}

function PixelCloud({
  x,
  y,
  fill,
  shade,
  className,
}: {
  x: number;
  y: number;
  fill: string;
  shade: string;
  className?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} className={className}>
      <rect x="6" y="0" width="14" height="3" fill={fill} />
      <rect x="2" y="3" width="24" height="4" fill={fill} />
      <rect x="0" y="7" width="30" height="4" fill={fill} />
      <rect x="2" y="9" width="26" height="2" fill={shade} />
      <rect x="14" y="1" width="6" height="2" fill={fill} />
    </g>
  );
}

function ValleyArtwork({
  mode,
  parallaxX,
  parallaxY,
  scrollOffset,
}: {
  mode: Theme;
  parallaxX: number;
  parallaxY: number;
  scrollOffset: number;
}) {
  const isDark = mode === 'dark';

  const farMove = `translate3d(${parallaxX * -6}px, ${parallaxY * -3 + scrollOffset * 0.05}px, 0)`;
  const midMove = `translate3d(${parallaxX * -12}px, ${parallaxY * -5 + scrollOffset * 0.1}px, 0)`;
  const nearMove = `translate3d(${parallaxX * -18}px, ${parallaxY * -7 + scrollOffset * 0.04}px, 0)`;
  const skyMove = `translate3d(${parallaxX * -3}px, ${parallaxY * -2 + scrollOffset * 0.02}px, 0)`;

  const mtnFar = isDark ? 'var(--px-night-mtn-far)' : 'var(--px-day-mtn-far)';
  const mtnMid = isDark ? 'var(--px-night-mtn-mid)' : 'var(--px-day-mtn-mid)';
  const mtnNear = isDark ? 'var(--px-night-mtn-near)' : 'var(--px-day-mtn-near)';
  const snow = isDark ? 'var(--px-night-snow)' : 'var(--px-day-snow)';
  const snowLit = isDark ? 'var(--px-night-snow-lit)' : 'var(--px-day-snow-shade)';
  const water = isDark ? 'var(--px-night-water)' : 'var(--px-day-water)';
  const foam = isDark ? 'var(--px-night-water-foam)' : 'var(--px-day-water-foam)';
  const meadowFar = isDark ? 'var(--px-night-meadow-far)' : 'var(--px-day-meadow-far)';
  const meadowNear = isDark ? 'var(--px-night-meadow-near)' : 'var(--px-day-meadow-near)';
  const treeDark = isDark ? 'var(--px-night-tree-dark)' : 'var(--px-day-tree-dark)';
  const treeMid = isDark ? 'var(--px-night-tree-mid)' : 'var(--px-day-tree-mid)';
  const cloudFill = isDark ? 'var(--px-night-cloud)' : 'var(--px-day-cloud)';
  const cloudShade = isDark ? 'var(--px-night-mtn-far)' : 'var(--px-day-cloud-shade)';

  const idSuffix = isDark ? 'night' : 'day';

  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      className="h-full w-full pixel-canvas-rendering select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={isDark ? 'var(--px-night-sky-top)' : 'var(--px-day-sky-top)'}
          />
          <stop
            offset="56%"
            stopColor={isDark ? 'var(--px-night-sky-mid)' : 'var(--px-day-sky-mid)'}
          />
          <stop
            offset="100%"
            stopColor={isDark ? 'var(--px-night-sky-low)' : 'var(--px-day-sky-low)'}
          />
        </linearGradient>
        <radialGradient id={`horizon-${idSuffix}`} cx="50%" cy="68%" r="45%">
          <stop
            offset="0%"
            stopColor={isDark ? 'var(--px-night-horizon)' : 'var(--px-day-sun)'}
            stopOpacity={isDark ? 0.55 : 0.45}
          />
          <stop
            offset="55%"
            stopColor={isDark ? 'var(--px-night-horizon)' : 'var(--px-day-sun)'}
            stopOpacity={isDark ? 0.14 : 0.12}
          />
          <stop
            offset="100%"
            stopColor={isDark ? 'var(--px-night-sky-low)' : 'var(--px-day-sky-low)'}
            stopOpacity={0}
          />
        </radialGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect x="0" y="0" width="320" height="180" fill={`url(#sky-${idSuffix})`} />
      <rect x="0" y="30" width="320" height="130" fill={`url(#horizon-${idSuffix})`} />

      {/* Celestial Layer */}
      <g style={{ transform: skyMove }} className="no-theme-transition">
        {isDark ? (
          <>
            {/* Twinkling stars */}
            {STARS.map((star, idx) => (
              <rect
                key={idx}
                x={star.x}
                y={star.y}
                width={star.s}
                height={star.s}
                fill="var(--px-star)"
                className="anim-twinkle"
                style={{ animationDelay: star.d }}
              />
            ))}
            {/* Stepped crescent moon + soft pixel halo */}
            <g transform="translate(248, 22)">
              <rect x="-4" y="-4" width="24" height="24" fill="var(--px-moon)" opacity="0.08" />
              <rect x="0" y="0" width="16" height="16" fill="var(--px-moon)" opacity="0.14" />
              <rect x="4" y="2" width="8" height="12" fill="var(--px-moon)" />
              <rect x="2" y="4" width="12" height="8" fill="var(--px-moon)" />
              <rect x="8" y="3" width="6" height="8" fill="var(--px-night-sky-top)" />
              <rect x="6" y="4" width="4" height="6" fill="var(--px-night-sky-top)" />
            </g>
          </>
        ) : (
          /* Stepped pixel sun + soft halo */
          <g transform="translate(244, 18)">
            <rect x="-8" y="-8" width="38" height="38" fill="var(--px-day-sun-halo)" opacity="0.45" />
            <rect x="-2" y="-2" width="26" height="26" fill="var(--px-day-sun-halo)" />
            <rect x="4" y="0" width="14" height="22" fill="var(--px-day-sun)" />
            <rect x="0" y="4" width="22" height="14" fill="var(--px-day-sun)" />
            <rect x="2" y="2" width="18" height="18" fill="var(--px-day-sun)" />
          </g>
        )}

        {/* Drifting pixel clouds */}
        <PixelCloud
          x={26}
          y={28}
          fill={cloudFill}
          shade={cloudShade}
          className="anim-cloud-1"
        />
        <PixelCloud
          x={146}
          y={18}
          fill={cloudFill}
          shade={cloudShade}
          className="anim-cloud-2"
        />
        <PixelCloud
          x={210}
          y={46}
          fill={cloudFill}
          shade={cloudShade}
          className="anim-cloud-1"
        />
      </g>

      {/* Far Mountain Range */}
      <g style={{ transform: farMove }} className="no-theme-transition">
        <polygon
          points="-20,145 -20,118 8,118 8,108 24,108 24,96 36,96 36,86 52,86 52,98 70,98 70,110 92,110 92,98 110,98 110,82 126,82 126,74 140,74 140,86 158,86 158,100 182,100 182,88 198,88 198,76 218,76 218,90 236,90 236,102 258,102 258,86 276,86 276,78 292,78 292,92 312,92 312,106 340,106 340,145"
          fill={mtnFar}
        />
        {/* Distant snow ridges */}
        <rect x="36" y="86" width="16" height="5" fill={snowLit} opacity="0.55" />
        <rect x="126" y="74" width="14" height="6" fill={snowLit} opacity="0.6" />
        <rect x="118" y="80" width="12" height="4" fill={snowLit} opacity="0.4" />
        <rect x="198" y="76" width="20" height="5" fill={snowLit} opacity="0.55" />
        <rect x="276" y="78" width="16" height="6" fill={snowLit} opacity="0.55" />
      </g>

      {/* Mid Snow-Capped Mountains + Waterfall Cliff */}
      <g style={{ transform: midMove }} className="no-theme-transition">
        {/* Left massif */}
        <polygon
          points="-20,152 -20,110 4,110 4,98 18,98 18,88 32,88 32,76 48,76 48,66 64,66 64,78 82,78 82,92 102,92 102,104 128,104 128,122 152,122 152,152"
          fill={mtnMid}
        />
        {/* Left snow cap */}
        <rect x="48" y="66" width="16" height="6" fill={snow} />
        <rect x="42" y="72" width="24" height="6" fill={snow} />
        <rect x="32" y="78" width="18" height="4" fill={snowLit} />
        <rect x="52" y="78" width="14" height="5" fill={snowLit} />

        {/* Right massif with waterfall notch */}
        <polygon
          points="178,152 178,120 198,120 198,104 218,104 218,90 236,90 236,74 252,74 252,62 272,62 272,74 290,74 290,90 310,90 310,104 340,104 340,152"
          fill={mtnMid}
        />
        {/* Right snow cap */}
        <rect x="252" y="62" width="20" height="6" fill={snow} />
        <rect x="242" y="68" width="32" height="6" fill={snow} />
        <rect x="236" y="74" width="16" height="5" fill={snowLit} />
        <rect x="260" y="74" width="16" height="5" fill={snowLit} />

        {/* Waterfall rocky basin on center-left flank */}
        <polygon
          points="100,154 100,118 118,118 118,110 144,110 144,116 172,116 172,124 198,124 198,154"
          fill={mtnNear}
        />

        {/* Animated Pixel Waterfall */}
        <g>
          <rect x="148" y="116" width="14" height="36" fill={water} />
          <rect x="150" y="116" width="3" height="36" fill={foam} opacity="0.55" />
          <rect x="157" y="116" width="2" height="36" fill={foam} opacity="0.45" />
          {/* Flowing cascades */}
          <rect x="149" y="118" width="3" height="6" fill={foam} className="anim-waterfall" />
          <rect
            x="155"
            y="124"
            width="4"
            height="7"
            fill={foam}
            className="anim-waterfall"
            style={{ animationDelay: '0.45s' }}
          />
          <rect
            x="152"
            y="130"
            width="3"
            height="6"
            fill={foam}
            className="anim-waterfall"
            style={{ animationDelay: '0.9s' }}
          />
          {/* Waterfall plunge pool mist */}
          <rect x="142" y="146" width="26" height="4" fill={foam} opacity="0.55" />
          <rect x="146" y="144" width="18" height="2" fill={foam} opacity="0.8" />
        </g>

        {/* Orange horizon rim glow right along distant valley saddle (dark mode signature) */}
        {isDark && (
          <rect
            x="110"
            y="102"
            width="108"
            height="2"
            fill="var(--px-night-horizon)"
            opacity="0.35"
          />
        )}
      </g>

      {/* Foreground Meadow, Stream & Pixel Pine Forest */}
      <g style={{ transform: nearMove }} className="no-theme-transition">
        {/* Far meadow ridge */}
        <polygon
          points="-20,180 -20,140 28,140 28,136 78,136 78,142 132,142 132,148 184,148 184,140 236,140 236,134 290,134 290,140 340,140 340,180"
          fill={meadowFar}
        />

        {/* Winding pixel river emerging from waterfall */}
        <rect x="140" y="148" width="30" height="6" fill={water} />
        <rect x="134" y="154" width="42" height="6" fill={water} />
        <rect x="122" y="160" width="52" height="6" fill={water} />
        <rect x="114" y="166" width="60" height="14" fill={water} />
        {/* Water shimmer pixels */}
        <rect x="144" y="151" width="8" height="1" fill={foam} opacity="0.8" />
        <rect x="150" y="157" width="12" height="1" fill={foam} opacity="0.65" />
        <rect x="128" y="163" width="10" height="1" fill={foam} opacity="0.7" />
        <rect x="138" y="170" width="16" height="1" fill={foam} opacity="0.6" />

        {/* Near meadow bank left & right */}
        <polygon
          points="-20,180 -20,152 24,152 24,156 70,156 70,162 118,162 118,180"
          fill={meadowNear}
        />
        <polygon
          points="174,180 174,162 216,162 216,154 268,154 268,148 340,148 340,180"
          fill={meadowNear}
        />

        {/* Meadow grass pixels & subtle blossom/orange firelight specks */}
        <rect x="42" y="160" width="3" height="2" fill={meadowFar} />
        <rect x="86" y="166" width="4" height="2" fill={meadowFar} />
        <rect x="206" y="164" width="4" height="2" fill={meadowFar} />
        <rect x="252" y="158" width="3" height="2" fill={meadowFar} />
        <rect x="284" y="166" width="4" height="2" fill={meadowFar} />
        {!isDark && (
          <>
            <rect x="52" y="165" width="2" height="2" fill="var(--orange)" opacity="0.85" />
            <rect x="94" y="170" width="2" height="2" fill="var(--px-day-sun)" />
            <rect x="218" y="168" width="2" height="2" fill="var(--orange)" opacity="0.85" />
            <rect x="242" y="160" width="2" height="2" fill="var(--px-day-sun)" />
          </>
        )}

        {/* Left pine tree cluster */}
        <PixelTree x={6} y={128} scale={1.25} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={26} y={134} scale={1.05} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={44} y={142} scale={0.95} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={66} y={138} scale={1.1} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={88} y={146} scale={0.85} darkColor={treeDark} midColor={treeMid} />

        {/* Right pine tree cluster */}
        <PixelTree x={212} y={142} scale={0.9} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={232} y={134} scale={1.1} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={256} y={126} scale={1.25} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={282} y={132} scale={1.15} darkColor={treeDark} midColor={treeMid} />
        <PixelTree x={302} y={138} scale={1.0} darkColor={treeDark} midColor={treeMid} />

        {/* Drifting night fireflies */}
        {isDark &&
          FIREFLIES.map((fly, idx) => (
            <g key={idx} className="anim-firefly" style={{ animationDelay: fly.d }}>
              <rect
                x={fly.x - 1}
                y={fly.y - 1}
                width="4"
                height="4"
                fill="var(--px-firefly)"
                opacity="0.24"
              />
              <rect x={fly.x} y={fly.y} width="2" height="2" fill="var(--px-firefly)" />
            </g>
          ))}
      </g>
    </svg>
  );
}

export function PixelValleyScene({
  theme,
  parallaxX,
  parallaxY,
  scrollOffset,
}: PixelValleySceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Night scene */}
      <div
        className="scene-layer absolute inset-0"
        style={{ opacity: theme === 'dark' ? 1 : 0 }}
      >
        <ValleyArtwork
          mode="dark"
          parallaxX={parallaxX}
          parallaxY={parallaxY}
          scrollOffset={scrollOffset}
        />
      </div>

      {/* Day scene */}
      <div
        className="scene-layer absolute inset-0"
        style={{ opacity: theme === 'light' ? 1 : 0 }}
      >
        <ValleyArtwork
          mode="light"
          parallaxX={parallaxX}
          parallaxY={parallaxY}
          scrollOffset={scrollOffset}
        />
      </div>

      {/* Soft bottom fade blending seamlessly into page canvas */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, var(--bg) 100%)',
        }}
      />
    </div>
  );
}
