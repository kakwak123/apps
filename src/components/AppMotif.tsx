// One small drawing per app, built from plain rectangles so the three read as a set.
// Each one shows the app's own idea: eight tiers, seven days of windows, a floor of tiles.

const SINGK_STEPS = [0, 1, 2, 3, 4, 5, 6, 7]

// [top, height] of the good window in each of the next seven days, on a 96-unit day.
const BUCKET_WINDOWS: [number, number][] = [
  [58, 18],
  [50, 22],
  [40, 26],
  [30, 20],
  [22, 16],
  [62, 14],
  [70, 18],
]

// 1 = new tile already laid, 0 = old floor.
const TILE_ROWS = [
  [1, 1, 1, 1, 1],
  [1, 1, 1, 0, 0],
  [1, 0, 0, 0, 0],
]

export default function AppMotif({ slug, className }: { slug: string; className?: string }) {
  if (slug === 'singk') {
    return (
      <svg className={className} viewBox="0 0 156 96" aria-hidden="true" focusable="false">
        {SINGK_STEPS.map((i) => (
          <rect key={i} x={i * 20} y={84 - i * 12} width={16} height={12 + i * 12} fill="currentColor" opacity={0.3 + i * 0.1} />
        ))}
      </svg>
    )
  }
  if (slug === 'bucket') {
    return (
      <svg className={className} viewBox="0 0 156 96" aria-hidden="true" focusable="false">
        {BUCKET_WINDOWS.map(([y, h], i) => (
          <g key={i}>
            <rect x={i * 23} y={0} width={18} height={96} fill="currentColor" opacity={0.14} />
            <rect x={i * 23} y={y} width={18} height={h} fill="currentColor" opacity={i === 2 ? 1 : 0.55} />
          </g>
        ))}
      </svg>
    )
  }
  if (slug === 'tile-designer') {
    return (
      <svg className={className} viewBox="0 0 156 96" aria-hidden="true" focusable="false">
        {TILE_ROWS.map((row, r) =>
          row.map((laid, c) => (
            <rect key={`${r}-${c}`} x={c * 32} y={r * 33} width={28} height={30} fill="currentColor" opacity={laid ? 0.82 : 0.16} />
          )),
        )}
      </svg>
    )
  }
  return null
}
