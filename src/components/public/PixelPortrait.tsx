import type { Theme } from '../../lib/types';

interface PixelPortraitProps {
  theme: Theme;
  name: string;
}

export function PixelPortrait({ theme, name }: PixelPortraitProps) {
  const isDark = theme === 'dark';

  return (
    <div className="relative mx-auto w-full max-w-[260px] select-none">
      {/* Stepped pixel shadow frame */}
      <div className="relative rounded-none border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2 pixel-shadow-frame">
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          role="img"
          aria-label={`pixel portrait illustration of ${name}`}
          className="block w-full h-auto pixel-canvas-rendering"
        >
          {/* Sky backdrop */}
          <rect
            x="0"
            y="0"
            width="24"
            height="24"
            fill={isDark ? 'var(--px-night-sky-mid)' : 'var(--px-day-sky-mid)'}
          />
          <rect
            x="0"
            y="15"
            width="24"
            height="9"
            fill={isDark ? 'var(--px-night-mtn-far)' : 'var(--px-day-mtn-far)'}
          />
          {/* Sun / moon corner detail */}
          <rect
            x="18"
            y="3"
            width="3"
            height="3"
            fill={isDark ? 'var(--px-moon)' : 'var(--px-day-sun)'}
          />
          {isDark && (
            <>
              <rect x="4" y="3" width="1" height="1" fill="var(--px-star)" />
              <rect x="8" y="2" width="1" height="1" fill="var(--px-star)" />
              <rect x="3" y="8" width="1" height="1" fill="var(--px-star)" />
            </>
          )}

          {/* Shoulders / sweater */}
          <rect x="5" y="18" width="14" height="6" fill="var(--px-shirt)" />
          <rect x="4" y="19" width="1" height="5" fill="var(--px-shirt-shade)" />
          <rect x="19" y="19" width="1" height="5" fill="var(--px-shirt-shade)" />
          <rect x="6" y="21" width="1" height="3" fill="var(--px-shirt-shade)" />
          <rect x="17" y="21" width="1" height="3" fill="var(--px-shirt-shade)" />
          {/* Orange collar trim */}
          <rect x="9" y="17" width="6" height="2" fill="var(--px-collar)" />
          <rect x="10" y="19" width="4" height="1" fill="var(--px-collar)" />

          {/* Neck */}
          <rect x="10" y="15" width="4" height="3" fill="var(--px-skin-shade)" />

          {/* Hair back & crown */}
          <rect x="7" y="4" width="10" height="4" fill="var(--px-hair)" />
          <rect x="6" y="5" width="12" height="5" fill="var(--px-hair)" />
          <rect x="8" y="4" width="4" height="1" fill="var(--px-hair-hi)" />
          <rect x="13" y="5" width="3" height="1" fill="var(--px-hair-hi)" />

          {/* Face */}
          <rect x="7" y="8" width="10" height="7" fill="var(--px-skin)" />
          <rect x="8" y="15" width="8" height="1" fill="var(--px-skin)" />
          {/* Ears */}
          <rect x="6" y="10" width="1" height="3" fill="var(--px-skin-shade)" />
          <rect x="17" y="10" width="1" height="3" fill="var(--px-skin-shade)" />
          {/* Subtle jawline shade */}
          <rect x="7" y="14" width="1" height="1" fill="var(--px-skin-shade)" />
          <rect x="16" y="14" width="1" height="1" fill="var(--px-skin-shade)" />

          {/* Hair fringe over forehead */}
          <rect x="7" y="7" width="3" height="2" fill="var(--px-hair)" />
          <rect x="10" y="7" width="5" height="1" fill="var(--px-hair)" />
          <rect x="15" y="7" width="2" height="2" fill="var(--px-hair)" />

          {/* Glasses */}
          <rect x="7" y="10" width="4" height="3" fill="var(--px-glasses)" />
          <rect x="13" y="10" width="4" height="3" fill="var(--px-glasses)" />
          <rect x="11" y="11" width="2" height="1" fill="var(--px-glasses)" />
          {/* Lenses & eyes */}
          <rect x="8" y="11" width="2" height="1" fill="var(--text)" opacity="0.25" />
          <rect x="14" y="11" width="2" height="1" fill="var(--text)" opacity="0.25" />
          <rect x="9" y="11" width="1" height="1" fill="var(--px-skin)" />
          <rect x="15" y="11" width="1" height="1" fill="var(--px-skin)" />

          {/* Friendly pixel smile */}
          <rect x="10" y="13" width="4" height="1" fill="var(--px-skin-shade)" />
          <rect x="11" y="14" width="2" height="1" fill="var(--px-glasses)" opacity="0.65" />

          {/* Laptop peeking edge at bottom */}
          <rect x="7" y="22" width="10" height="2" fill="var(--device-bezel)" />
          <rect x="11" y="23" width="2" height="1" fill="var(--teal)" />
        </svg>
      </div>
      {/* Quiet pixel corner label */}
      <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-muted)] lowercase">
        <span className="font-pixel text-[var(--teal)]">lvl. 06 dev</span>
        <span>{name}</span>
      </div>
    </div>
  );
}
