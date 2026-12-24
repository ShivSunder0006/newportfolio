import { m } from 'framer-motion';
import useDraw from './useDraw';

// LoRA: keep W frozen and learn a low-rank update B·A (rank r much smaller than d)
const LoraFigure = () => {
    const draw = useDraw();
    return (
        <svg viewBox="0 0 480 360" role="img" aria-labelledby="lora-title" className="h-auto w-full" fontFamily="inherit">
            <title id="lora-title">LoRA: the pretrained weight matrix W (d by d) stays frozen; a trainable low-rank pair B (d by r) and A (r by d) is added to it</title>
            <defs>
                <pattern id="lora-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <path d="M0 0 V8" stroke="#3A4672" strokeWidth="1.5" />
                </pattern>
            </defs>

            <rect x="28" y="60" width="130" height="130" fill="url(#lora-hatch)" stroke="#DCE3FF" strokeWidth="1.5" />
            <text x="93" y="132" textAnchor="middle" fontSize="26" fontWeight="700" fill="#DCE3FF">W</text>
            <text x="93" y="212" textAnchor="middle" fontSize="12" fill="#9AA4C7">frozen · d × d</text>

            <text x="182" y="132" textAnchor="middle" fontSize="24" fill="#DCE3FF">+</text>

            <m.rect x="206" y="60" width="30" height="130" fill="#4C63E6" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: '221px 190px', transformBox: 'view-box' }} />
            <text x="221" y="212" textAnchor="middle" fontSize="12" fill="#8CA5FF" fontWeight="700">B</text>
            <text x="221" y="228" textAnchor="middle" fontSize="12" fill="#9AA4C7">d × r</text>

            <text x="262" y="132" textAnchor="middle" fontSize="20" fill="#DCE3FF">·</text>

            <m.rect x="284" y="111" width="130" height="30" fill="#4C63E6" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: '284px 126px', transformBox: 'view-box' }} />
            <text x="349" y="165" textAnchor="middle" fontSize="12" fill="#8CA5FF" fontWeight="700">A</text>
            <text x="349" y="181" textAnchor="middle" fontSize="12" fill="#9AA4C7">r × d</text>

            <m.path d="M28 280 H414" stroke="#DCE3FF" strokeWidth="1" fill="none" {...draw(0.8, 0.8)} />
            <text x="28" y="312" fontSize="20" fontWeight="700" fill="#DCE3FF">W′ = W + B·A</text>
            <text x="28" y="336" fontSize="12" fill="#9AA4C7">Only B and A are trained, with r ≪ d.</text>
        </svg>
    );
};

export default LoraFigure;
