// Figures for the compression article. Numbers come from src/data/compression.json, exported from the measured results.
import { useState } from 'react';
import { Figure } from './PlateFigures';
import { Bars, LineChart } from './ChartKit';
import { C } from './chartColors';
import data from '../../data/compression.json';

const kb = (n) => `${(n / 1000).toFixed(1)} KB`;

export const NextWordFigure = () => (
    <Figure caption="The model's real guesses for the next word after “Max hid under the”, and what each one would cost to store.">
        <Bars rows={data.next_words.map((w, i) => ({
            label: w.word, value: w.p, highlight: i === 0,
            display: `${(100 * w.p).toFixed(1)}% → ${w.bits.toFixed(1)} bits`,
        }))} />
    </Figure>
);

export const SizesFigure = () => {
    const [mode, setMode] = useState('each');
    const rows = [
        { label: 'Original text', value: data.text_bytes, display: kb(data.text_bytes) },
        ...data.sizes[mode].map((s) => ({ ...s, value: s.bytes, display: `${kb(s.bytes)} · ${(data.text_bytes / s.bytes).toFixed(1)}×` })),
        { label: 'EdgeLM-100M (each story alone)', value: data.model_bytes, display: `${kb(data.model_bytes)} · ${(data.text_bytes / data.model_bytes).toFixed(1)}×`, highlight: true, color: C.good },
    ];
    return (
        <Figure caption={`Total size of ${data.n_stories} unseen stories. The size of the model itself is not included; more on that below.`}>
            <div className="mb-5 flex flex-wrap gap-2 font-sans" role="group" aria-label="How the ordinary compressors are used">
                {[['each', 'One file per story'], ['joined', 'All stories in one file']].map(([k, label]) => (
                    <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`btn btn-sm ${mode === k ? 'btn-primary' : 'btn-ghost'}`}>{label}</button>
                ))}
            </div>
            <Bars rows={rows} max={data.text_bytes} />
        </Figure>
    );
};

// Low bits = dark blue, high bits = amber
const shade = (b) => {
    const t = Math.min(1, b / 8);
    return t < 0.12 ? 'transparent' : `rgba(245, 163, 92, ${(0.12 + 0.68 * t).toFixed(2)})`;
};

export const StoryCostFigure = () => {
    const [pick, setPick] = useState(data.story.default);
    const { tokens, bits } = data.story;
    return (
        <Figure caption="A story the model never saw in training, coloured by how many bits each piece costs. Tap or hover over any piece.">
            <p className="font-serif text-lg leading-[2] text-fg">
                {tokens.map((t, i) => (
                    <span key={i} onMouseEnter={() => setPick(i)} onClick={() => setPick(i)}
                        className={`cursor-pointer whitespace-pre-wrap rounded-sm ${pick === i ? 'outline outline-2 outline-accent' : ''}`}
                        style={{ background: shade(bits[i]) }}>{t}</span>
                ))}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 font-sans text-sm">
                <p className="text-muted">
                    <strong className="text-fg">“{tokens[pick].trim() || '↵'}”</strong> cost {bits[pick].toFixed(2)} bits: the model gave it a {(100 * 2 ** -bits[pick]).toPrecision(2)}% chance.
                </p>
                <span className="flex items-center gap-2 text-dim">0 bits
                    <span className="h-3 w-24 rounded" style={{ background: 'linear-gradient(90deg, rgba(245,163,92,0.05), rgba(245,163,92,0.8))' }} />8+
                </span>
            </div>
        </Figure>
    );
};

export const PositionFigure = () => (
    <Figure caption={`Average cost of a token by where it falls in the story, across ${data.n_stories} stories (positions grouped; later groups have fewer stories).`}>
        <LineChart
            id="cmp-pos" title="Bits per token by position in the story"
            points={data.by_position} xDomain={[0, 256]} yDomain={[0, 3]}
            xTicks={[[0, '0'], [64, '64'], [128, '128'], [192, '192'], [256, '256']]}
            yTicks={[[0, '0'], [1, '1'], [2, '2'], [3, '3']]}
            xLabel="position in the story (tokens)" yLabel="bits per token">
            {({ x, y }) => data.by_position.map(([a, b]) => <circle key={a} cx={x(a)} cy={y(b)} r="3" fill={C.accent} />)}
        </LineChart>
    </Figure>
);

export const DomainsFigure = () => (
    <Figure caption="Bits needed per byte of text (lower is better, 8 means no compression). Ten 400-byte samples of each kind.">
        <div className="space-y-6 font-sans">
            {data.domains.map((d) => (
                <div key={d.label}>
                    <p className="mb-2 text-sm font-semibold text-fg">{d.label}</p>
                    <Bars max={20} rows={[
                        { label: 'EdgeLM-100M', value: d.model, display: d.model.toFixed(2), color: d.model > 8 ? C.bad : d.model < d.brotli ? C.good : C.warm },
                        { label: 'brotli', value: d.brotli, display: d.brotli.toFixed(2) },
                    ]} />
                </div>
            ))}
        </div>
    </Figure>
);
