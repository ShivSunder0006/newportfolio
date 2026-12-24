import { m } from 'framer-motion';
import useDraw from './useDraw';

const Box = ({ y, label }) => (
    <g>
        <rect x="130" y={y} width="140" height="38" fill="#0F1730" stroke="#DCE3FF" strokeWidth="1.5" />
        <text x="200" y={y + 24} textAnchor="middle" fontSize="13" fill="#DCE3FF" fontWeight="600">{label}</text>
    </g>
);

// A residual block: the identity shortcut carries x around the two weight layers and adds it back
const ResNetFigure = () => {
    const draw = useDraw();
    return (
        <svg viewBox="0 0 480 360" role="img" aria-labelledby="resnet-title" className="h-auto w-full" fontFamily="inherit">
            <title id="resnet-title">Residual block: input x passes through two weight layers and, via an identity shortcut, is added back to the output</title>
            <text x="200" y="22" textAnchor="middle" fontSize="15" fill="#DCE3FF" fontWeight="700">x</text>
            <m.path d="M200 30 V60" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(0)} />
            <Box y={60} label="Weight layer" />
            <m.path d="M200 98 V120" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(0.15, 0.4)} />
            <Box y={120} label="ReLU" />
            <m.path d="M200 158 V180" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(0.3, 0.4)} />
            <Box y={180} label="Weight layer" />
            <m.path d="M200 218 V250" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(0.45, 0.4)} />
            <circle cx="200" cy="264" r="14" fill="#0F1730" stroke="#DCE3FF" strokeWidth="1.5" />
            <path d="M192 264 H208 M200 256 V272" stroke="#DCE3FF" strokeWidth="1.5" />
            <m.path d="M214 264 V288" stroke="#DCE3FF" strokeWidth="1.5" fill="none" {...draw(0.55, 0.3)} />
            <Box y={288} label="ReLU" />

            {/* identity shortcut */}
            <m.path d="M200 44 H380 V264 H214" stroke="#8CA5FF" strokeWidth="3" fill="none" strokeLinejoin="round" {...draw(0.7, 1.3)} />
            <path d="M222 258 L214 264 L222 270" stroke="#8CA5FF" strokeWidth="3" fill="none" />
            <text x="392" y="160" fontSize="13" fill="#8CA5FF" fontWeight="700">identity</text>
            <text x="392" y="177" fontSize="13" fill="#8CA5FF" fontWeight="700">shortcut</text>

            <text x="108" y="160" textAnchor="end" fontSize="13" fill="#9AA4C7">F(x)</text>
            <text x="232" y="258" fontSize="13" fill="#9AA4C7">F(x) + x</text>
        </svg>
    );
};

export default ResNetFigure;
