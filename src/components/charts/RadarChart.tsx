import { motion } from 'framer-motion';

interface RadarChartProps {
    scores: { label: string; value: number; color: string }[];
    size?: number;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildPolygonPoints(cx: number, cy: number, r: number, count: number) {
    return Array.from({ length: count }, (_, i) => {
        const pt = polarToCartesian(cx, cy, r, (360 / count) * i);
        return `${pt.x},${pt.y}`;
    }).join(' ');
}

export function RadarChart({ scores, size = 220 }: RadarChartProps) {
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.38;
    const count = scores.length;
    const levels = [0.25, 0.5, 0.75, 1];

    // Build data polygon points
    const dataPoints = scores.map((s, i) => {
        const r = (s.value / 100) * maxR;
        return polarToCartesian(cx, cy, r, (360 / count) * i);
    });
    const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            style={{ overflow: 'visible' }}
        >
            {/* Grid rings */}
            {levels.map((lvl) => (
                <polygon
                    key={lvl}
                    points={buildPolygonPoints(cx, cy, maxR * lvl, count)}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={lvl === 1 ? 1.5 : 1}
                    opacity={0.6}
                />
            ))}

            {/* Axis lines */}
            {scores.map((_, i) => {
                const outer = polarToCartesian(cx, cy, maxR, (360 / count) * i);
                return (
                    <line
                        key={i}
                        x1={cx}
                        y1={cy}
                        x2={outer.x}
                        y2={outer.y}
                        stroke="var(--border)"
                        strokeWidth={1}
                        opacity={0.5}
                    />
                );
            })}

            {/* Data area fill */}
            <motion.polygon
                points={dataPolygon}
                fill="var(--accent)"
                fillOpacity={0.12}
                stroke="var(--accent)"
                strokeWidth={2}
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
            />

            {/* Data point dots */}
            {dataPoints.map((pt, i) => (
                <motion.circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={4}
                    fill={scores[i].color}
                    stroke="var(--surface)"
                    strokeWidth={2}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.3 }}
                />
            ))}

            {/* Labels */}
            {scores.map((s, i) => {
                const labelR = maxR + 22;
                const pt = polarToCartesian(cx, cy, labelR, (360 / count) * i);
                const angle = (360 / count) * i;
                const anchor = angle > 10 && angle < 170 ? 'middle' : angle >= 170 && angle <= 190 ? 'end' : angle > 350 ? 'middle' : 'middle';
                const textAnchor =
                    Math.abs(pt.x - cx) < 10 ? 'middle' : pt.x < cx ? 'end' : 'start';

                return (
                    <g key={i}>
                        <text
                            x={pt.x}
                            y={pt.y - 4}
                            textAnchor={textAnchor}
                            fontSize={9.5}
                            fontFamily="DM Sans, sans-serif"
                            fontWeight={600}
                            fill="var(--text3)"
                            letterSpacing="0.04em"

                        >
                            {s.label.toUpperCase()}
                        </text>
                        <text
                            x={pt.x}
                            y={pt.y + 8}
                            textAnchor={textAnchor}
                            fontSize={11}
                            fontFamily="DM Sans, sans-serif"
                            fontWeight={700}
                            fill={s.color}
                        >
                            {s.value}
                        </text>
                    </g>
                );
            })}

            {/* Center dot */}
            <circle cx={cx} cy={cy} r={3} fill="var(--border)" />
        </svg>
    );
}