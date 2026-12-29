interface XicalcoliuhquiDividerProps {
  compact?: boolean;
}

export function XicalcoliuhquiDivider({ compact = false }: XicalcoliuhquiDividerProps) {
  if (compact) {
    return (
      <svg
        width="100%"
        height="10"
        viewBox="0 0 240 10"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        style={{ flex: 1, minWidth: 60 }}
      >
        <line x1="0" y1="5" x2="240" y2="5" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      width="100%"
      height="18"
      viewBox="0 0 360 18"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{ display: 'block', margin: '0 auto', maxWidth: 340 }}
    >
      <line x1="0" y1="9" x2="144" y2="9" stroke="rgba(31,27,24,0.16)" strokeWidth="1" />
      <path
        d="M150 9 H158 V4 H166 V14 H174 V9 H186 V4 H194 V14 H202 V9 H210"
        fill="none"
        stroke="var(--rumbo-current)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <rect
        x="176.5"
        y="5.5"
        width="7"
        height="7"
        transform="rotate(45 180 9)"
        fill="var(--surface-amate)"
        stroke="var(--rumbo-current)"
        strokeWidth="1.3"
      />
      <line x1="216" y1="9" x2="360" y2="9" stroke="rgba(31,27,24,0.16)" strokeWidth="1" />
    </svg>
  );
}
