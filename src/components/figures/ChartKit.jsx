// Small chart pieces shared by the EdgeLM and compression articles.
import { m } from 'framer-motion';
import useDraw from './useDraw';
import { C } from './chartColors';

// Horizontal bars in HTML, so labels stay readable on phones
export const Bars = ({ rows, max }) => {
    const top = max ?? Math.max(...rows.map((r) => r.value));
    return (
        <ul className="space-y-3.5 font-sans">
            {rows.map((r) => (
                <li key={r.label}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
                        <span className={r.highlight ? 'font-semibold text-fg' : 'text-muted'}>{r.label}</span>
                        <span className="shrink-0 font-semibold tabular-nums text-fg">{r.display}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded bg-raised/60">
                        <m.div
                            className="h-full origin-left rounded transition-[width] duration-500 motion-reduce:transition-none"
                            style={{ width: `${Math.max(0.6, (100 * r.value) / top)}%`, background: r.color ?? (r.highlight ? C.accent : '#3A4A82') }}
                            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
};

// Line chart: points are [x, y]; ticks are [value, label]
export const LineChart = ({ id, title, points, xDomain, yDomain, xTicks, yTicks, xLabel, yLabel, marks = [], children }) => {
    const draw = useDraw();
    const [L, R, T, B] = [46, 462, 30, 222];
    const x = (v) => L + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * (R - L);
    const y = (v) => B - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * (B - T);
    const d = points.map(([a, b], i) => `${i ? 'L' : 'M'}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join(' ');
    return (
        <svg viewBox="0 0 480 270" role="img" aria-labelledby={id} className="h-auto w-full" fontFamily="inherit">
            <title id={id}>{title}</title>
            <text x={L - 36} y="14" fontSize="13" fill={C.dim}>{yLabel}</text>
            {yTicks.map(([v, label]) => (
                <g key={v}>
                    <path d={`M${L} ${y(v)} H${R}`} stroke={C.grid} />
                    <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill={C.dim}>{label}</text>
                </g>
            ))}
            {xTicks.map(([v, label]) => (
                <text key={v} x={x(v)} y={B + 18} textAnchor="middle" fontSize="13" fill={C.dim}>{label}</text>
            ))}
            <text x={(L + R) / 2} y={B + 38} textAnchor="middle" fontSize="13" fill={C.dim}>{xLabel}</text>
            {marks.map((k) => (
                <g key={k.x}>
                    <path d={`M${x(k.x)} ${T} V${B}`} stroke={C.warm} strokeWidth="1.2" strokeDasharray="4 4" />
                    <text x={x(k.x) + 6} y={T + 12} fontSize="13" fill={C.warm}>{k.label}</text>
                </g>
            ))}
            <m.path d={d} stroke={C.accent} strokeWidth="2.2" fill="none" strokeLinejoin="round" {...draw(0, 1.4)} />
            {children?.({ x, y })}
        </svg>
    );
};
