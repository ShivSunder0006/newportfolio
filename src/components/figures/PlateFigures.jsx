// Figures for the number-plate detection article. All drawn from the article's own
// code and numbers: layer sizes come from the model definitions, counts from the dataset filter.
import { m } from 'framer-motion';
import useDraw from './useDraw';

const INK = '#DCE3FF';
const DIM = '#9AA4C7';
const ACCENT = '#8CA5FF';
const PANEL = '#0F1730';
const WARM = '#F5A35C';
const GOOD = '#5FD39A';
const BAD = '#FF7A85';

export const Figure = ({ caption, children, className = '' }) => (
    <figure className={`my-10 ${className}`}>
        <div className="overflow-hidden rounded-xl border border-line bg-surface p-4 md:p-6">{children}</div>
        {caption && <figcaption className="mt-3 text-center font-sans text-sm text-muted">{caption}</figcaption>}
    </figure>
);

const Arrow = ({ x1, y1, x2: tx, y2: ty, color = INK }) => {
    const x2 = Number(tx);
    const y2 = Number(ty);
    return (
    <g stroke={color} strokeWidth="1.5" fill="none">
        <path d={`M${x1} ${y1} L${x2} ${y2}`} />
        <path d={`M${x2 - 7} ${y2 - 5} L${x2} ${y2} L${x2 - 7} ${y2 + 5}`} />
    </g>
    );
};

/* ------------------------------------------------------------------ */
/* 1. Baseline CNN: generated from build_cnn_model()                   */
/* ------------------------------------------------------------------ */
const stages = [
    { label: 'Input', dim: '256²×3', h: 150, w: 14, fill: '#26335F' },
    { label: 'Conv 32', dim: '256²×32', h: 150, w: 22, fill: '#2B3C78' },
    { label: 'Pool', dim: '128²', h: 110, w: 22, fill: '#1A2547', pool: true },
    { label: 'Conv 64', dim: '128²×64', h: 110, w: 30, fill: '#32488F' },
    { label: 'Pool', dim: '64²', h: 80, w: 30, fill: '#1A2547', pool: true },
    { label: 'Conv 128', dim: '64²×128', h: 80, w: 38, fill: '#3B54A8' },
    { label: 'Pool', dim: '32²', h: 58, w: 38, fill: '#1A2547', pool: true },
    { label: 'Conv 256', dim: '32²×256', h: 58, w: 46, fill: '#4C63E6' },
    { label: 'Pool', dim: '16²', h: 42, w: 46, fill: '#1A2547', pool: true },
];

const CNN_GAP = 36;
const cnnNodes = stages.reduce((acc, s) => {
    const prev = acc[acc.length - 1];
    const x = prev ? prev.x + prev.w + CNN_GAP : 18;
    return [...acc, { ...s, x }];
}, []);
const lastNode = cnnNodes[cnnNodes.length - 1];

export const BaselineCnnFigure = () => {
    const draw = useDraw();
    const midY = 110;
    const nodes = cnnNodes;
    const headX = lastNode.x + lastNode.w + CNN_GAP + 6;
    const dense = [
        { label: 'Flatten', dim: '65,536' },
        { label: 'Dense 512', dim: 'ReLU · Dropout 0.5' },
        { label: 'Dense 256', dim: 'ReLU · Dropout 0.5' },
        { label: 'Dense 4', dim: 'sigmoid' },
    ];
    return (
        <svg viewBox="0 0 1000 250" role="img" aria-labelledby="cnn-title" className="h-auto w-full" fontFamily="inherit">
            <title id="cnn-title">Baseline CNN: a 256 by 256 RGB image passes through four convolution and max-pooling stages, is flattened, goes through two dense layers with dropout, and ends in four sigmoid outputs</title>
            {nodes.map((n, i) => (
                <g key={i}>
                    <rect x={n.x} y={midY - n.h / 2} width={n.w} height={n.h} rx="3" fill={n.fill} stroke={n.pool ? DIM : ACCENT} strokeWidth="1.2" strokeDasharray={n.pool ? '3 3' : undefined} />
                    <text x={n.x + n.w / 2} y={midY + 100} textAnchor="middle" fontSize="11.5" fill={INK} fontWeight="600">{n.label}</text>
                    <text x={n.x + n.w / 2} y={midY + 116} textAnchor="middle" fontSize="9.5" fill={DIM}>{n.dim}</text>
                </g>
            ))}
            {nodes.slice(0, -1).map((n, i) => (
                <m.path key={i} d={`M${n.x + n.w + 3} ${midY} H${nodes[i + 1].x - 3}`} stroke={DIM} strokeWidth="1.2" fill="none" {...draw(i * 0.08, 0.4)} />
            ))}

            {/* dense head */}
            {dense.map((d, i) => {
                const dx = headX + i * 74;
                const hh = [70, 62, 48, 30][i];
                return (
                    <g key={d.label}>
                        <rect x={dx} y={midY - hh / 2} width="50" height={hh} rx="6" fill={i === 3 ? '#4C63E6' : PANEL} stroke={i === 3 ? INK : ACCENT} strokeWidth="1.4" />
                        <text x={dx + 25} y={midY + 4} textAnchor="middle" fontSize="10" fill={INK} fontWeight="700">{i === 3 ? '4' : i === 0 ? '⋮' : d.label.split(' ')[1]}</text>
                        <text x={dx + 25} y={midY + 100} textAnchor="middle" fontSize="11.5" fill={INK} fontWeight="600">{d.label}</text>
                        <text x={dx + 25} y={midY + 116} textAnchor="middle" fontSize="9" fill={DIM}>{d.dim.split(' · ')[0]}</text>
                        {d.dim.includes('·') && <text x={dx + 25} y={midY + 128} textAnchor="middle" fontSize="9" fill={DIM}>{d.dim.split(' · ')[1]}</text>}
                        {i < dense.length - 1 && <Arrow x1={dx + 54} y1={midY} x2={dx + 70} y2={midY} color={DIM} />}
                    </g>
                );
            })}
            <Arrow x1={nodes[nodes.length - 1].x + nodes[nodes.length - 1].w + 3} y1={midY} x2={headX - 3} y2={midY} color={DIM} />

            <text x={headX + 3 * 74 + 25} y="24" textAnchor="middle" fontSize="11" fill={ACCENT} fontWeight="700">x_center · y_center · width · height</text>
            <path d={`M${headX + 3 * 74 + 25} 30 V${midY - 20}`} stroke={ACCENT} strokeWidth="1" strokeDasharray="3 3" />
            <text x="18" y="24" fontSize="11" fill={DIM}>solid = convolution · dashed = 2×2 max-pool</text>
        </svg>
    );
};

/* ------------------------------------------------------------------ */
/* 2. YOLO-style pipeline concept                                      */
/* ------------------------------------------------------------------ */
export const YoloConceptFigure = () => {
    const draw = useDraw();
    const gx = 498;
    const gy = 62;
    const cell = 32;
    return (
        <svg viewBox="0 0 900 270" role="img" aria-labelledby="yolo-title" className="h-auto w-full" fontFamily="inherit">
            <title id="yolo-title">YOLO-style pipeline: an input image goes through a feature-extraction backbone, then a spatial prediction grid where each cell predicts a box and confidence, and finally bounding-box predictions are drawn on the image</title>

            {/* 1 input */}
            <rect x="20" y="60" width="150" height="130" rx="8" fill="#1A2547" stroke={ACCENT} />
            <rect x="46" y="128" width="98" height="40" rx="4" fill="#26335F" />
            <rect x="62" y="143" width="66" height="18" rx="2" fill={INK} />
            <text x="95" y="155" textAnchor="middle" fontSize="9" fill={PANEL} fontWeight="700">PLATE</text>
            <text x="95" y="216" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">Input image</text>

            <Arrow x1="176" y1="125" x2="214" y2="125" color={DIM} />

            {/* 2 backbone */}
            {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={222 + i * 22} y={78 + i * 9} width="40" height={94 - i * 18} rx="4" fill="#2B3C78" stroke={ACCENT} opacity={1 - i * 0.12} />
            ))}
            <text x="276" y="216" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">Backbone</text>
            <text x="276" y="233" textAnchor="middle" fontSize="11" fill={DIM}>feature extraction</text>

            <Arrow x1="334" y1="125" x2="372" y2="125" color={DIM} />
            <text x="418" y="104" textAnchor="middle" fontSize="11" fill={DIM}>S × S</text>
            <text x="418" y="118" textAnchor="middle" fontSize="11" fill={DIM}>feature map</text>

            {/* 3 grid */}
            <rect x={gx - 34} y={gy} width={cell * 4} height={cell * 4} rx="4" fill="#1A2547" stroke={ACCENT} />
            {[1, 2, 3].map((i) => (
                <g key={i} stroke="#3A4A82" strokeWidth="1">
                    <path d={`M${gx - 34 + i * cell} ${gy} V${gy + cell * 4}`} />
                    <path d={`M${gx - 34} ${gy + i * cell} H${gx - 34 + cell * 4}`} />
                </g>
            ))}
            <rect x={gx - 34 + cell * 2} y={gy + cell * 2} width={cell} height={cell} fill={ACCENT} opacity="0.35" stroke={ACCENT} strokeWidth="2" />
            <text x={gx - 34 + cell * 2.5} y={gy + cell * 2.62} textAnchor="middle" fontSize="9" fill={INK} fontWeight="700">cell</text>
            <text x={gx + 30} y="216" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">Prediction grid</text>
            <text x={gx + 30} y="233" textAnchor="middle" fontSize="11" fill={DIM}>each cell: box + confidence</text>

            <Arrow x1="600" y1="125" x2="650" y2="125" color={DIM} />

            {/* 4 output */}
            <rect x="660" y="60" width="150" height="130" rx="8" fill="#1A2547" stroke={ACCENT} />
            <rect x="686" y="128" width="98" height="40" rx="4" fill="#26335F" />
            <rect x="702" y="143" width="66" height="18" rx="2" fill={INK} />
            <m.rect x="696" y="136" width="86" height="32" fill="none" stroke={GOOD} strokeWidth="2.5" {...draw(0.1, 1.1)} />
            <rect x="696" y="118" width="62" height="16" fill={GOOD} />
            <text x="727" y="130" textAnchor="middle" fontSize="10" fill={PANEL} fontWeight="700">plate 0.95</text>
            <text x="735" y="216" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">Detections</text>
            <text x="735" y="233" textAnchor="middle" fontSize="11" fill={DIM}>box · confidence</text>

            <text x="450" y="22" textAnchor="middle" fontSize="12" fill={ACCENT} fontWeight="700">One forward pass. No separate region-proposal stage.</text>
        </svg>
    );
};

/* ------------------------------------------------------------------ */
/* 3. YOLOv8 vs the final custom CNN                                   */
/* ------------------------------------------------------------------ */
const compareRows = [
    { y: 70, v8: ['Input', '640 × 640'], mine: ['Input', '256 × 256 × 3'], kept: true },
    { y: 128, v8: ['Backbone', 'C2f / CSP blocks'], mine: ['Feature extraction', '4 × Conv · LeakyReLU · BN · MaxPool'], kept: 'changed' },
    { y: 186, v8: ['SPPF', 'multi-receptive-field pooling'], mine: ['', 'omitted'], kept: false },
    { y: 244, v8: ['Neck', 'FPN / PAN feature fusion'], mine: ['', 'omitted'], kept: false },
    { y: 302, v8: ['Detect head', 'anchor-free · 3 scales'], mine: ['Flatten → Dense 128 → Dense 64', 'Dense 4 (sigmoid) · one box'], kept: 'changed' },
    { y: 360, v8: ['Training signal', 'task-aligned assignment + detection losses'], mine: ['Training signal', 'GIoU loss · one box per image'], kept: 'changed' },
];

export const ArchCompareFigure = () => (
    <svg viewBox="0 0 860 440" role="img" aria-labelledby="cmp-title" className="h-auto w-full" fontFamily="inherit">
        <title id="cmp-title">Side by side: YOLOv8 with backbone, SPPF, neck and multi-scale head versus the final custom CNN, which omits SPPF and the neck and ends in a single four-value dense output</title>
        <text x="200" y="32" textAnchor="middle" fontSize="15" fill={INK} fontWeight="700">YOLOv8 (reference)</text>
        <text x="660" y="32" textAnchor="middle" fontSize="15" fill={ACCENT} fontWeight="700">Final model (cnn-usecase2)</text>
        <text x="430" y="32" textAnchor="middle" fontSize="11" fill={DIM}>vs</text>
        {compareRows.map((r, i) => (
            <g key={i}>
                <rect x="40" y={r.y} width="320" height="44" rx="8" fill={PANEL} stroke={INK} strokeWidth="1.3" />
                <text x="200" y={r.y + 19} textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">{r.v8[0]}</text>
                <text x="200" y={r.y + 35} textAnchor="middle" fontSize="10.5" fill={DIM}>{r.v8[1]}</text>

                {r.kept === false ? (
                    <g>
                        <rect x="500" y={r.y} width="320" height="44" rx="8" fill="none" stroke={BAD} strokeWidth="1.4" strokeDasharray="5 4" />
                        <text x="660" y={r.y + 27} textAnchor="middle" fontSize="12" fill={BAD} fontWeight="700">✕  {r.v8[0]} omitted</text>
                    </g>
                ) : (
                    <g>
                        <rect x="500" y={r.y} width="320" height="44" rx="8" fill={r.kept === 'changed' ? '#1B2A66' : PANEL} stroke={r.kept === 'changed' ? WARM : GOOD} strokeWidth="1.5" />
                        <text x="660" y={r.y + 19} textAnchor="middle" fontSize="12" fill={INK} fontWeight="700">{r.mine[0]}</text>
                        <text x="660" y={r.y + 35} textAnchor="middle" fontSize="10.5" fill={DIM}>{r.mine[1]}</text>
                    </g>
                )}
                {i < compareRows.length - 1 && <>
                    <path d={`M200 ${r.y + 44} V${r.y + 58}`} stroke={DIM} strokeWidth="1.3" />
                    <path d={`M660 ${r.y + 44} V${r.y + 58}`} stroke={r.kept === false || compareRows[i + 1].kept === false ? BAD : DIM} strokeWidth="1.3" strokeDasharray={compareRows[i + 1].kept === false ? '3 3' : undefined} />
                </>}
            </g>
        ))}
        <g fontSize="11" fill={DIM}>
            <rect x="500" y="420" width="12" height="12" rx="3" fill="#1B2A66" stroke={WARM} />
            <text x="520" y="430">simplified</text>
            <rect x="600" y="420" width="12" height="12" rx="3" fill="none" stroke={BAD} strokeDasharray="3 2" />
            <text x="620" y="430">removed</text>
            <rect x="700" y="420" width="12" height="12" rx="3" fill={PANEL} stroke={GOOD} />
            <text x="720" y="430">kept</text>
        </g>
    </svg>
);

/* ------------------------------------------------------------------ */
/* 4. GIoU                                                             */
/* ------------------------------------------------------------------ */
const GiouPanel = ({ ox, title, gt, pr, note }) => {
    const en = {
        x1: Math.min(gt.x, pr.x), y1: Math.min(gt.y, pr.y),
        x2: Math.max(gt.x + gt.w, pr.x + pr.w), y2: Math.max(gt.y + gt.h, pr.y + pr.h),
    };
    return (
        <g transform={`translate(${ox} 0)`}>
            <text x="190" y="28" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">{title}</text>
            <rect x={en.x1} y={en.y1} width={en.x2 - en.x1} height={en.y2 - en.y1} fill="none" stroke={DIM} strokeWidth="1.5" strokeDasharray="6 4" />
            <rect x={gt.x} y={gt.y} width={gt.w} height={gt.h} fill={GOOD} fillOpacity="0.18" stroke={GOOD} strokeWidth="2.2" />
            <rect x={pr.x} y={pr.y} width={pr.w} height={pr.h} fill={WARM} fillOpacity="0.18" stroke={WARM} strokeWidth="2.2" />
            <text x={en.x1 + 4} y={en.y1 - 6} fontSize="11" fill={DIM}>A꜀ enclosing box</text>
            <text x="190" y="222" textAnchor="middle" fontSize="11.5" fill={DIM}>{note}</text>
        </g>
    );
};

export const GiouFigure = () => (
    <svg viewBox="0 0 800 300" role="img" aria-labelledby="giou-title" className="h-auto w-full" fontFamily="inherit">
        <title id="giou-title">GIoU: a ground-truth box, a predicted box and the smallest enclosing box, shown for overlapping boxes and for disjoint boxes where plain IoU would be zero</title>
        <GiouPanel ox={10} title="Overlapping boxes" gt={{ x: 90, y: 70, w: 150, h: 90 }} pr={{ x: 150, y: 110, w: 150, h: 90 }} note="IoU > 0 · the enclosing box adds a size/position penalty" />
        <GiouPanel ox={410} title="Disjoint boxes (IoU = 0)" gt={{ x: 40, y: 70, w: 110, h: 70 }} pr={{ x: 230, y: 130, w: 110, h: 70 }} note="IoU = 0, gradient 0 · GIoU still pulls them together" />
        <g fontSize="11.5" fontWeight="600">
            <rect x="40" y="248" width="12" height="12" fill={GOOD} fillOpacity="0.4" stroke={GOOD} />
            <text x="58" y="259" fill={INK}>ground truth</text>
            <rect x="150" y="248" width="12" height="12" fill={WARM} fillOpacity="0.4" stroke={WARM} />
            <text x="168" y="259" fill={INK}>prediction</text>
            <rect x="248" y="248" width="12" height="12" fill="none" stroke={DIM} strokeDasharray="3 2" />
            <text x="266" y="259" fill={INK}>smallest enclosing box</text>
        </g>
        <text x="560" y="262" textAnchor="middle" fontSize="13" fill={ACCENT} fontWeight="700">GIoU = IoU − (A꜀ − Aᵤ) / A꜀ &nbsp;&nbsp;·&nbsp;&nbsp; L = 1 − GIoU</text>
    </svg>
);

/* ------------------------------------------------------------------ */
/* 5. Dataset filtering and split                                      */
/* ------------------------------------------------------------------ */
export const FilterSplitFigure = () => {
    const draw = useDraw();
    const W = 760;
    const total = 15338;
    const kept = 14724;
    const removed = 614;
    const split = [
        { label: 'Train', n: 10306, fill: '#4C63E6' },
        { label: 'Validation', n: 2945, fill: '#8CA5FF' },
        { label: 'Test', n: 1473, fill: '#DCE3FF' },
    ];
    const fmt = (n) => n.toLocaleString('en-US');
    let sx = 0;
    return (
        <svg viewBox="0 0 800 270" role="img" aria-labelledby="split-title" className="h-auto w-full" fontFamily="inherit">
            <title id="split-title">The coordinate filter removed 614 of 15,338 images, leaving 14,724, which were split into 10,306 training, 2,945 validation and 1,473 test images</title>
            <g transform="translate(20 0)">
                <text x="0" y="24" fontSize="12" fill={DIM} fontWeight="700" letterSpacing="1.2">BEFORE → AFTER FILTERING</text>
                <rect x="0" y="40" width={W * (kept / total)} height="34" rx="4" fill="#4C63E6" />
                <rect x={W * (kept / total)} y="40" width={W * (removed / total)} height="34" fill={BAD} />
                <text x="12" y="62" fontSize="13" fill="#fff" fontWeight="700">{fmt(kept)} kept</text>
                <text x={W - 2} y="96" textAnchor="end" fontSize="12" fill={BAD} fontWeight="700">{fmt(removed)} removed (4.0%)</text>
                <text x="0" y="96" fontSize="12" fill={DIM}>{fmt(total)} images in the raw set</text>

                <text x="0" y="146" fontSize="12" fill={DIM} fontWeight="700" letterSpacing="1.2">70 / 20 / 10 SPLIT OF THE {fmt(kept)}</text>
                {split.map((s, i) => {
                    const w = W * (s.n / kept);
                    const x = sx;
                    sx += w;
                    return (
                        <g key={s.label}>
                            <m.rect x={x} y="162" width={w} height="34" fill={s.fill} stroke={PANEL} strokeWidth="2"
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} />
                            <text x={x + w / 2} y="184" textAnchor="middle" fontSize="12.5" fill={i === 2 ? PANEL : i === 1 ? PANEL : '#fff'} fontWeight="700">{i === 2 ? '' : fmt(s.n)}</text>
                            <text x={x + w / 2} y={i === 2 ? 216 : 218} textAnchor="middle" fontSize="12" fill={INK} fontWeight="600">{s.label}{i === 2 ? ` · ${fmt(s.n)}` : ''}</text>
                        </g>
                    );
                })}
                <m.path d={`M0 250 H${W}`} stroke={DIM} strokeWidth="1" strokeDasharray="2 4" fill="none" {...draw(0.2, 0.8)} />
            </g>
        </svg>
    );
};
