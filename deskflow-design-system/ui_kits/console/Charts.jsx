/* ============================================================
   Charts.jsx — lightweight SVG charts using chart tokens
   LineChart (近7日趋势)  +  DonutChart (渠道占比)
   ============================================================ */

function LineChart({ series, labels }) {
  const W = 640, H = 230, padL = 36, padR = 12, padT = 16, padB = 28;
  const iw = W - padL - padR, ih = H - padT - padB;
  const allMax = Math.max(...series.flatMap((s) => s.data));
  const maxY = Math.ceil(allMax / 20) * 20;
  const n = labels.length;
  const x = (i) => padL + (iw * i) / (n - 1);
  const y = (v) => padT + ih - (ih * v) / maxY;
  const gridVals = [0, maxY / 4, maxY / 2, (maxY * 3) / 4, maxY];

  const pathFor = (data) => data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const areaFor = (data) => pathFor(data) + ` L${x(n - 1)},${padT + ih} L${x(0)},${padT + ih} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
      <defs>
        {series.map((s, si) => (
          <linearGradient key={si} id={`grad${si}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: s.color, stopOpacity: 0.18 }} />
            <stop offset="100%" style={{ stopColor: s.color, stopOpacity: 0 }} />
          </linearGradient>
        ))}
      </defs>
      {gridVals.map((v, i) => (
        <g key={i}>
          <line x1={padL} y1={y(v)} x2={W - padR} y2={y(v)} style={{ stroke: "var(--chart-grid)" }} strokeWidth="1" />
          <text x={padL - 8} y={y(v) + 4} textAnchor="end" style={{ fill: "var(--chart-tick)", fontSize: 11, fontFamily: "var(--font-num)" }}>{v}</text>
        </g>
      ))}
      {series.map((s, si) => <path key={si} d={areaFor(s.data)} fill={`url(#grad${si})`} />)}
      {series.map((s, si) => (
        <path key={si} d={pathFor(s.data)} fill="none" style={{ stroke: s.color }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {labels.map((l, i) => (
        <text key={i} x={x(i)} y={H - 8} textAnchor="middle" style={{ fill: "var(--chart-tick)", fontSize: 11, fontFamily: "var(--font-sans)" }}>{l}</text>
      ))}
    </svg>
  );
}

function DonutChart({ data, size = 180, thickness = 30 }) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const r = (size - thickness) / 2;
  const c = size / 2;
  const circ = 2 * Math.PI * r;
  const gap = 5; // px separator between segments — avoids seam overlap
  let acc = 0;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={c} cy={c} r={r} fill="none" style={{ stroke: "var(--bg-subtle)" }} strokeWidth={thickness} />
      {data.map((d, i) => {
        const len = (d.value / total) * circ;
        const seg = Math.max(len - gap, 1);
        const off = -(acc + gap / 2);
        acc += len;
        return (
          <circle key={i} cx={c} cy={c} r={r} fill="none"
            style={{ stroke: d.color }} strokeWidth={thickness}
            strokeDasharray={`${seg} ${circ - seg}`}
            strokeDashoffset={off}
            strokeLinecap="butt" />
        );
      })}
    </svg>
  );
}

/* mini sparkline for metric cards */
function Spark({ data, color }) {
  const W = 96, H = 34;
  const max = Math.max(...data), min = Math.min(...data);
  const x = (i) => (W * i) / (data.length - 1);
  const y = (v) => H - 3 - ((H - 6) * (v - min)) / (max - min || 1);
  const d = data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ display: "block" }}>
      <path d={d} fill="none" style={{ stroke: color }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

Object.assign(window, { LineChart, DonutChart, Spark });
