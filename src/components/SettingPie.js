'use client';
import { useState } from 'react';

// 設定1〜6の事後確率を円グラフで表示。一番確率が高い設定の扇だけ少し大きく描く
const fmt = (pct) => (pct === 0 ? '0' : pct < 0.1 ? pct.toFixed(2) : pct < 1 ? pct.toFixed(1) : String(Math.round(pct)));

export default function SettingPie({ posteriors, colors }) {
  const [hover, setHover] = useState(null);
  const C = 110;          // 中心
  const R = 92;           // 通常の半径
  const R_TOP = 104;      // 最有力の半径
  const maxIdx = posteriors.indexOf(Math.max(...posteriors));

  let angle = -Math.PI / 2; // 12時の位置から時計回り
  const slices = posteriors.map((p, i) => {
    const start = angle;
    const sweep = p * Math.PI * 2;
    angle += sweep;
    return { i, p, start, end: angle, sweep };
  });

  const path = ({ start, end, sweep }, r) => {
    if (sweep >= Math.PI * 2 - 1e-6) {
      return `M ${C} ${C - r} A ${r} ${r} 0 1 1 ${C - 0.01} ${C - r} Z`;
    }
    const x1 = C + r * Math.cos(start), y1 = C + r * Math.sin(start);
    const x2 = C + r * Math.cos(end), y2 = C + r * Math.sin(end);
    return `M ${C} ${C} L ${x1} ${y1} A ${r} ${r} 0 ${sweep > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`;
  };

  const top = slices[maxIdx];
  const shown = hover ?? maxIdx;

  return (
    <div className="pie-wrap">
      <div className="pie-figure">
        <svg viewBox="0 0 220 220" role="img" aria-label={`設定別の確率。最有力は設定${maxIdx + 1}（${fmt(top.p * 100)}%）`}>
          {slices.filter(s => s.sweep > 0).map(s => (
            <path
              key={s.i}
              d={path(s, s.i === maxIdx ? R_TOP : R)}
              fill={colors[s.i]}
              className="pie-gap"
              strokeWidth="2"
              strokeLinejoin="round"
              opacity={hover === null || hover === s.i ? 1 : 0.45}
              onPointerEnter={() => setHover(s.i)}
              onPointerLeave={() => setHover(null)}
            >
              <title>{`設定${s.i + 1}：${fmt(s.p * 100)}%`}</title>
            </path>
          ))}
          {/* 中央の穴に、最有力（ホバー中はその設定）を表示 */}
          <circle className="pie-hole" cx={C} cy={C} r="50" />
          <text x={C} y={C - 10} textAnchor="middle" className="pie-center-label">設定{shown + 1}</text>
          <text x={C} y={C + 20} textAnchor="middle" className="pie-center-value">{fmt(posteriors[shown] * 100)}%</text>
        </svg>
      </div>

      <ul className="pie-legend">
        {posteriors.map((p, i) => (
          <li
            key={i}
            className={`pie-legend-item ${i === maxIdx ? 'top' : ''}`}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            <span className="pie-swatch" style={{ background: colors[i] }} />
            <span className="pie-legend-name">設定{i + 1}</span>
            <span className="pie-legend-pct">{fmt(p * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
