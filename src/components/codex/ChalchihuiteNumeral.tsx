import type { RumboId } from '../../engine/types';

interface ChalchihuiteNumeralProps {
  value: number; // 1..13
  nahuatl: string;
  rumboId?: RumboId;
  compact?: boolean;
  showLabel?: boolean;
}

const RUMBO_PALETTES: Record<RumboId, [string, string, string]> = {
  este: ['#9E2A2B', '#C8963E', '#2B7A78'],
  norte: ['#2B2D30', '#3A6B6C', '#9E2A2B'],
  oeste: ['#3D405B', '#9C7A2B', '#2B7A78'],
  sur: ['#1F6F5B', '#C8963E', '#2B7A78'],
};

function getBeadRows(value: number): number[] {
  if (value <= 5) return [value];
  if (value <= 10) return [5, value - 5];
  return [5, 5, value - 10];
}

export function ChalchihuiteNumeral({
  value,
  nahuatl,
  rumboId = 'este',
  compact = false,
  showLabel = true,
}: ChalchihuiteNumeralProps) {
  const palette = RUMBO_PALETTES[rumboId];
  const rows = getBeadRows(Math.max(1, Math.min(13, value)));
  const r = compact ? 5.5 : 8.5;
  const gap = compact ? 4 : 6;
  const step = r * 2 + gap;
  const maxCols = Math.max(...rows);
  const width = maxCols * step + gap;
  const height = rows.length * step + gap;

  let beadIdx = 0;

  return (
    <div className="chalchihuite-wrap" aria-label={`Numeral ${value}, ${nahuatl}`}>
      <svg
        className="chalchihuite-svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-hidden="true"
      >
        {rows.map((count, rowIndex) => {
          const rowWidth = count * step - gap;
          const offsetX = (width - rowWidth) / 2;
          const cy = gap + r + rowIndex * step;
          return Array.from({ length: count }).map((_, colIndex) => {
            const cx = offsetX + r + colIndex * step;
            const fill = palette[beadIdx % palette.length];
            beadIdx += 1;
            return (
              <g key={`${rowIndex}-${colIndex}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={fill}
                  stroke="#1F1B18"
                  strokeWidth={compact ? 1 : 1.4}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r * 0.52}
                  fill="none"
                  stroke="#FBF8F1"
                  strokeWidth={compact ? 0.9 : 1.2}
                />
                <circle cx={cx} cy={cy} r={r * 0.2} fill="#FBF8F1" />
              </g>
            );
          });
        })}
      </svg>
      {showLabel && (
        <div className="chalchihuite-meta">
          <span className="chalchihuite-num">{value}</span>
          <span className="chalchihuite-nah">{nahuatl}</span>
        </div>
      )}
    </div>
  );
}
