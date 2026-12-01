// Weekly commits, oldest to newest. Fixed size, so it never shifts layout.
export function Sparkline({ values, width = 104, height = 18 }: { values: number[]; width?: number; height?: number }) {
  const max = Math.max(1, ...values);
  const bw = width / values.length;
  return (
    <svg
      className="spark"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`public commits per week, last ${values.length} weeks: ${values.join(", ")}`}
    >
      {values.map((v, i) => {
        const h = v === 0 ? 1 : Math.max(2, (v / max) * height);
        return <rect key={i} x={i * bw + 0.5} y={height - h} width={bw - 1.5} height={h} rx={0.5} />;
      })}
    </svg>
  );
}
