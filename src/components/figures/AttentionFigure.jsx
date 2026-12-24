import { m } from 'framer-motion';
import useDraw from './useDraw';

const inputs = [{ l: 'Q', y: 70 }, { l: 'K', y: 160 }, { l: 'V', y: 250 }];
const heads = [{ l: 'Head 1', y: 70 }, { l: 'Head 2', y: 160 }, { l: 'Head h', y: 250 }];

// Multi-head attention: Q, K and V feed h parallel heads, which are concatenated and projected
const AttentionFigure = () => {
    const draw = useDraw();
    return (
        <svg viewBox="0 0 480 360" role="img" aria-labelledby="attn-title" className="h-auto w-full" fontFamily="inherit">
            <title id="attn-title">Multi-head attention: queries, keys and values go into h parallel scaled dot-product attention heads, then are concatenated and linearly projected</title>

            {inputs.map((a, i) => heads.map((h, j) => (
                <m.path
                    key={`${i}-${j}`}
                    d={`M64 ${a.y} C 120 ${a.y}, 120 ${h.y}, 170 ${h.y}`}
                    stroke={i === j ? '#8CA5FF' : '#3A4672'}
                    strokeWidth={i === j ? 2 : 1.25}
                    fill="none"
                    {...draw(0.05 * (i * 3 + j), 0.8)}
                />
            )))}

            {inputs.map((a) => (
                <g key={a.l}>
                    <circle cx="46" cy={a.y} r="18" fill="#0F1730" stroke="#DCE3FF" strokeWidth="1.5" />
                    <text x="46" y={a.y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#DCE3FF">{a.l}</text>
                </g>
            ))}

            {heads.map((h) => (
                <g key={h.l}>
                    <rect x="170" y={h.y - 24} width="104" height="48" fill="#0F1730" stroke="#DCE3FF" strokeWidth="1.5" />
                    <text x="222" y={h.y - 3} textAnchor="middle" fontSize="13" fontWeight="600" fill="#DCE3FF">{h.l}</text>
                    <text x="222" y={h.y + 14} textAnchor="middle" fontSize="10.5" fill="#9AA4C7">softmax(QKᵀ/√d)V</text>
                </g>
            ))}

            {heads.map((h, i) => (
                <m.path key={h.l} d={`M274 ${h.y} C 310 ${h.y}, 310 160, 340 160`} stroke="#DCE3FF" strokeWidth="1.25" fill="none" {...draw(0.7 + i * 0.1, 0.7)} />
            ))}

            <rect x="340" y="136" width="100" height="48" fill="#0F1730" stroke="#DCE3FF" strokeWidth="1.5" />
            <text x="390" y="165" textAnchor="middle" fontSize="13" fontWeight="600" fill="#DCE3FF">Concat</text>
            <m.path d="M390 184 V220" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(1.2, 0.4)} />
            <rect x="340" y="220" width="100" height="48" fill="#4C63E6" />
            <text x="390" y="249" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F1730">Linear</text>
            <m.path d="M390 268 V310" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(1.4, 0.4)} />
            <path d="M384 302 L390 312 L396 302" stroke="#DCE3FF" strokeWidth="1.5" fill="none" />
        </svg>
    );
};

export default AttentionFigure;
