export function Globe() {
  return (
    <svg
      className="globe"
      aria-hidden="true"
      viewBox="0 0 480 430"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <clipPath id="sphere">
          <circle cx="240" cy="215" r="166" />
        </clipPath>
      </defs>
      <g transform="rotate(-23 240 215)">
        <circle
          cx="240"
          cy="215"
          r="193"
          strokeDasharray="1 6"
          strokeWidth="3"
        />
        <circle cx="240" cy="215" r="166" strokeWidth="1.5" />
        {Array.from({ length: 13 }, (_, i) => (
          <ellipse
            key={i}
            cx="240"
            cy="215"
            rx={166 * Math.sin((i * Math.PI) / 26)}
            ry="166"
            opacity=".65"
          />
        ))}
        <g clipPath="url(#sphere)">
          {Array.from({ length: 23 }, (_, i) => (
            <path
              key={i}
              d={`M55 ${i * 16 + 39} q185 ${65 * Math.sin((i * Math.PI) / 22)} 370 0`}
              opacity=".6"
            />
          ))}
        </g>
        <path d="M240 5v420M2 215h476" strokeDasharray="4 5" />
        <ellipse cx="240" cy="215" rx="235" ry="44" strokeWidth="2" />
        <circle cx="421" cy="187" r="8" fill="currentColor" />
      </g>
      <path d="M387 40v46m-23-23h46M63 319v28m-14-14h28" strokeWidth="2" />
    </svg>
  );
}
export function Cover({ index: i }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      className="cover"
      viewBox="0 0 360 180"
      style={{
        background: [
          "#e1e9eb",
          "#f3dcd3",
          "#e7e6da",
          "#e5dfe8",
          "#f4e6cb",
          "#dbe8df",
        ][i],
      }}
      fill="none"
      stroke="#222120"
      strokeWidth="1.4"
    >
      {Array.from(
        { length: 21 },
        (_, k) =>
          [
            <ellipse
              key={k}
              cx={130 + 5 * k}
              cy="90"
              rx="39"
              ry={14 + 56 * Math.abs(Math.sin(k / 4))}
            />,
            <path
              key={k}
              d={`M${30 + k * 7} 180 180 ${20 + k * 5} ${330 - k * 7} 0`}
            />,
            <rect
              key={k}
              x={110 + k * 3}
              y={20 + k * 3}
              width={140 - k * 6}
              height={140 - k * 6}
              transform={`rotate(${k * 5} 180 90)`}
            />,
            <ellipse
              key={k}
              cx="180"
              cy="90"
              rx="89"
              ry="34"
              transform={`rotate(${k * 9} 180 90)`}
            />,
            <circle key={k} cx={121 + k * 6} cy="90" r={66 - 1.7 * k} />,
            <path
              key={k}
              d={`M0 ${185 - k * 6} Q115 ${50 - k * 7} 180 ${120 - k * 4} T360 ${90 - k * 6}`}
            />,
          ][i],
      )}
    </svg>
  );
}
