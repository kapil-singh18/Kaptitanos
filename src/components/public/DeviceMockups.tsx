import type { MockupVariant } from '../../lib/types';

function MockScreenContent({ variant }: { variant: MockupVariant }) {
  switch (variant) {
    case 'tempo-app':
      return (
        <div
          className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5"
          style={{
            background:
              'linear-gradient(135deg, var(--mock-1-a) 0%, var(--mock-1-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-tight text-[var(--text)]">
              tempo<span className="text-[var(--orange)]">.</span>
            </span>
            <span className="text-[10px] font-medium text-[var(--text-muted)]">
              deep work · sprint 14
            </span>
          </div>
          <div className="my-auto flex flex-col items-center justify-center py-3">
            <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-4 border-[var(--teal)]/35 bg-[var(--bg-elevated)]/65">
              <div className="text-center">
                <div className="font-display tabular-nums text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  24:18
                </div>
                <div className="text-[10px] text-[var(--teal)] font-medium">
                  focusing
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-[var(--teal)]" />
              <span className="h-1.5 w-8 rounded-full bg-[var(--teal)]" />
              <span className="h-1.5 w-8 rounded-full bg-[var(--orange)]" />
              <span className="h-1.5 w-8 rounded-full bg-[var(--border-strong)]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['api refactor', 'ui polish', 'ship notes'].map((task, i) => (
              <div
                key={task}
                className="rounded-md bg-[var(--bg-elevated)]/70 px-2 py-1.5 text-[10px] text-[var(--text)] truncate"
              >
                <span className={i < 2 ? 'text-[var(--teal)] mr-1' : 'text-[var(--orange)] mr-1'}>
                  {i < 2 ? '✓' : '•'}
                </span>
                {task}
              </div>
            ))}
          </div>
        </div>
      );

    case 'kiln-app':
      return (
        <div
          className="relative flex h-full w-full flex-col gap-3 p-4 sm:p-5"
          style={{
            background:
              'linear-gradient(135deg, var(--mock-2-a) 0%, var(--mock-2-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-bold text-[var(--text)]">
              kiln<span className="text-[var(--orange)]">.</span>
            </span>
            <div className="flex-1 max-w-[190px] rounded-md bg-[var(--bg-elevated)]/75 px-2.5 py-1 text-[10px] text-[var(--text-muted)]">
              ⌘K search 86k notes...
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[var(--bg-elevated)]/80 p-2.5 flex flex-col justify-between">
              <div className="h-10 rounded bg-[var(--orange)]/25" />
              <div className="mt-2 h-2 w-3/4 rounded bg-[var(--text)]/25" />
              <div className="mt-1 h-2 w-1/2 rounded bg-[var(--text)]/15" />
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)]/80 p-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-[var(--teal)]/45" />
                <div className="h-2 w-4/5 rounded bg-[var(--text)]/20" />
                <div className="h-2 w-2/3 rounded bg-[var(--orange)]/35" />
              </div>
              <div className="text-[9px] font-medium text-[var(--text-muted)]">
                sql · snippet
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-[var(--bg-elevated)]/80 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded bg-[var(--teal)]/30" />
                <div>
                  <div className="h-2 w-28 rounded bg-[var(--text)]/30" />
                  <div className="mt-1 h-1.5 w-16 rounded bg-[var(--text)]/15" />
                </div>
              </div>
              <span className="text-[9px] font-semibold text-[var(--orange)]">38ms</span>
            </div>
          </div>
        </div>
      );

    case 'monsoon-coffee':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-2-a) 0%, var(--mock-2-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-medium text-[var(--text)]">
            <span className="font-display font-bold">monsoon roasters</span>
            <span className="text-[var(--text-muted)]">shop · subscribe</span>
          </div>
          <div className="my-2 grid grid-cols-5 gap-2 items-end">
            <div className="col-span-3 space-y-2">
              <div className="font-display text-sm sm:text-base font-bold leading-tight text-[var(--text)]">
                small-batch chikmagalur roasts.
              </div>
              <div className="h-6 w-20 rounded bg-[var(--orange)] text-[var(--on-orange)] text-[9px] font-semibold flex items-center justify-center">
                order bag
              </div>
            </div>
            <div className="col-span-2 flex justify-end">
              <div className="h-20 w-16 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 p-2 flex flex-col justify-between">
                <div className="h-2 w-8 rounded bg-[var(--orange)]" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-[var(--text)]/25" />
                  <div className="h-1.5 w-2/3 rounded bg-[var(--text)]/15" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2 text-[9px] text-[var(--text-muted)]">
            <span>washed · citrus</span>
            <span>·</span>
            <span>medium roast</span>
          </div>
        </div>
      );

    case 'kora-ledger':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-1-a) 0%, var(--mock-1-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-display font-bold text-[var(--text)]">kora ledger</span>
            <span className="font-medium text-[var(--teal)]">q4 reconciled</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { k: 'runway', v: '14 mo' },
              { k: 'invoiced', v: '$84k' },
              { k: 'pending', v: '3' },
            ].map((stat) => (
              <div key={stat.k} className="rounded bg-[var(--bg-elevated)]/80 p-2">
                <div className="text-[8px] text-[var(--text-muted)]">{stat.k}</div>
                <div className="font-display tabular-nums text-xs font-bold text-[var(--text)]">
                  {stat.v}
                </div>
              </div>
            ))}
          </div>
          {/* Mini bar visualization */}
          <div className="flex h-12 items-end gap-1.5 rounded bg-[var(--bg-elevated)]/65 px-2.5 pb-2 pt-3">
            {[45, 72, 58, 92, 66, 84, 76, 98].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  backgroundColor: idx === 7 ? 'var(--orange)' : 'var(--teal)',
                  opacity: 0.45 + idx * 0.06,
                }}
              />
            ))}
          </div>
        </div>
      );

    case 'banyan-studio':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-4-a) 0%, var(--mock-4-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span className="font-display font-bold text-[var(--text)]">banyan press</span>
            <span>issue 09</span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="space-y-2 flex flex-col justify-center">
              <div className="font-display text-sm font-bold leading-snug text-[var(--text)]">
                courtyard homes & shade.
              </div>
              <div className="h-1.5 w-full rounded bg-[var(--text)]/20" />
              <div className="h-1.5 w-4/5 rounded bg-[var(--text)]/15" />
              <div className="h-1.5 w-2/3 rounded bg-[var(--orange)]/60" />
            </div>
            <div className="aspect-[4/3] rounded bg-[var(--bg-elevated)]/75 p-2 flex items-end">
              <div className="w-full h-full rounded-sm border border-[var(--border-strong)] flex items-end justify-center gap-1 p-1.5">
                <div className="w-4 h-3/4 bg-[var(--text)]/25" />
                <div className="w-5 h-full bg-[var(--orange)]/45" />
                <div className="w-4 h-2/3 bg-[var(--teal)]/45" />
              </div>
            </div>
          </div>
          <div className="border-t border-[var(--border)] pt-1.5 text-[9px] text-[var(--text-muted)]">
            long-form essays · print & web
          </div>
        </div>
      );

    case 'trailnote':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-5-a) 0%, var(--mock-5-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-display font-bold text-[var(--text)]">trailnote</span>
            <span className="text-[var(--orange)] font-medium">offline ready</span>
          </div>
          <div className="relative my-2 flex-1 rounded-md bg-[var(--bg-elevated)]/70 p-2 overflow-hidden flex flex-col justify-end">
            <svg viewBox="0 0 180 60" className="w-full h-14" aria-hidden="true">
              <path
                d="M0 52 L28 40 L52 44 L82 22 L116 30 L146 14 L180 28 L180 60 L0 60 Z"
                fill="var(--teal)"
                opacity="0.24"
              />
              <path
                d="M0 52 L28 40 L52 44 L82 22 L116 30 L146 14 L180 28"
                fill="none"
                stroke="var(--teal)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="82" cy="22" r="3" fill="var(--orange)" />
              <circle cx="146" cy="14" r="3" fill="var(--orange)" />
            </svg>
          </div>
          <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
            <span>harishchandragad · 14.2 km</span>
            <span className="tabular-nums font-medium text-[var(--text)]">+820m</span>
          </div>
        </div>
      );

    case 'veranda-stays':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-3-a) 0%, var(--mock-3-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-display font-bold text-[var(--text)]">veranda stays</span>
            <span className="text-[var(--text-muted)]">12 homes</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2 flex-1">
            {[
              { name: 'alibaag', c: 'var(--teal)' },
              { name: 'coorg', c: 'var(--orange)' },
              { name: 'goa', c: 'var(--teal)' },
            ].map((home) => (
              <div
                key={home.name}
                className="rounded bg-[var(--bg-elevated)]/80 p-1.5 flex flex-col justify-between"
              >
                <div
                  className="flex-1 rounded-sm opacity-40"
                  style={{ backgroundColor: home.c }}
                />
                <span className="mt-1.5 text-[9px] font-medium text-[var(--text)]">
                  {home.name}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
            <span>instant availability</span>
            <span className="text-[var(--teal)] font-medium">book direct →</span>
          </div>
        </div>
      );

    case 'paperfold':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background:
              'linear-gradient(145deg, var(--mock-6-a) 0%, var(--mock-6-b) 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-display font-bold text-[var(--text)]">paperfold</span>
            <span className="text-[var(--text-muted)]">changelog</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2 flex-1">
            <div className="space-y-1.5 rounded bg-[var(--bg-elevated)]/65 p-2">
              <div className="h-1.5 w-3/4 rounded bg-[var(--teal)]/60" />
              <div className="h-1.5 w-full rounded bg-[var(--text)]/20" />
              <div className="h-1.5 w-2/3 rounded bg-[var(--text)]/20" />
              <div className="h-1.5 w-4/5 rounded bg-[var(--text)]/15" />
            </div>
            <div className="col-span-2 space-y-2 rounded bg-[var(--bg-elevated)]/85 p-2.5">
              <div className="h-2.5 w-1/2 rounded bg-[var(--text)]/35" />
              <div className="h-1.5 w-full rounded bg-[var(--text)]/18" />
              <div className="h-1.5 w-5/6 rounded bg-[var(--text)]/18" />
              <div className="mt-2 inline-block rounded bg-[var(--orange)]/25 px-1.5 py-0.5 text-[8px] font-semibold text-[var(--orange)]">
                released 2.4
              </div>
            </div>
          </div>
          <div className="text-[9px] text-[var(--text-muted)]">markdown → clean docs in 1.2s</div>
        </div>
      );
  }
}

export function LaptopMockup({
  variant,
  compact = false,
}: {
  variant: MockupVariant;
  compact?: boolean;
}) {
  return (
    <div className="relative mx-auto w-full select-none">
      {/* Lid / Screen */}
      <div className="relative rounded-t-xl border-[6px] sm:border-[8px] border-[var(--device-frame)] bg-[var(--device-bezel)] shadow-lg overflow-hidden">
        {/* Camera notch dot */}
        <div className="flex h-3 items-center justify-center bg-[var(--device-frame)]">
          <div className="h-1 w-1 rounded-full bg-[var(--text-muted)]/45" />
        </div>
        <div className={compact ? 'aspect-[16/10] w-full overflow-hidden' : 'aspect-[16/10] w-full overflow-hidden'}>
          <MockScreenContent variant={variant} />
        </div>
      </div>
      {/* Laptop aluminum/slate base */}
      <div className="relative -mx-[3%] h-2.5 sm:h-3 rounded-b-lg bg-[var(--device-stand)] border-t border-[var(--border)] flex justify-center">
        <div className="h-1 w-12 rounded-b bg-[var(--device-frame)]/45" />
      </div>
    </div>
  );
}

export function PhoneMockup({ variant }: { variant: MockupVariant }) {
  return (
    <div className="relative w-[132px] sm:w-[152px] rounded-[22px] border-[6px] border-[var(--device-frame)] bg-[var(--device-bezel)] shadow-2xl overflow-hidden select-none">
      {/* Speaker pill */}
      <div className="flex h-4 items-center justify-center bg-[var(--device-frame)]">
        <div className="h-1 w-8 rounded-full bg-[var(--text-muted)]/35" />
      </div>
      <div className="aspect-[9/15] w-full overflow-hidden">
        <MockScreenContent variant={variant} />
      </div>
    </div>
  );
}
