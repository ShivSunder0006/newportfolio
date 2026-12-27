// Figures for the EdgeLM-100M article. Numbers come from src/data/edgelm.json, exported from the project's result files.
import { useState } from 'react';
import { Figure } from './PlateFigures';
import { Bars, LineChart } from './ChartKit';
import { C } from './chartColors';
import data from '../../data/edgelm.json';

const steps = [
    ['Clean', '2.7M stories, re-split by hash'],
    ['Tokenize', '8,192-token byte-level BPE'],
    ['Train', '2.14B tokens on 2× T4'],
    ['Evaluate', 'one test run, at the end'],
    ['Quantize', '201.7 MB → 107.3 MB'],
    ['Ship', 'llama.cpp + Kotlin, offline'],
];

export const PipelineFigure = () => (
    <Figure caption="The whole project in one line. Every stage had pass/fail criteria written down before it ran.">
        <ol className="grid grid-cols-2 gap-3 font-sans sm:grid-cols-3">
            {steps.map(([name, note], i) => (
                <li key={name} className="rounded-lg border border-line-strong/60 bg-card p-4">
                    <span className="eyebrow text-accent">{i + 1}</span>
                    <p className="mt-1 font-semibold text-fg">{name}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{note}</p>
                </li>
            ))}
        </ol>
    </Figure>
);

export const ParamsFigure = () => (
    <Figure caption="Where the 100,687,104 parameters live. The output layer reuses the embedding table, so it costs nothing extra.">
        <Bars rows={[
            { label: 'Feed-forward layers (SwiGLU)', value: 70778880, display: '70.8M · 70.3%', highlight: true },
            { label: 'Attention (12 query heads, 4 key-value heads)', value: 23592960, display: '23.6M · 23.4%' },
            { label: 'Token embedding, shared with the output', value: 6291456, display: '6.3M · 6.2%' },
            { label: 'Normalization', value: 23808, display: '0.02M · 0.02%' },
        ]} />
    </Figure>
);

export const LossFigure = () => (
    <Figure caption="Validation loss over the full run, every 100 steps. The dashed line is where the first Kaggle session ended and the second one resumed.">
        <LineChart
            id="edge-loss"
            title="Validation loss falls from 3.09 at step 100 to 1.01 at step 8,170, with no visible jump where training resumed at step 4,862"
            points={data.val_loss} xDomain={[0, 8170]} yDomain={[0.8, 3.2]}
            xTicks={[[0, '0'], [2000, '2,000'], [4000, '4,000'], [6000, '6,000'], [8000, '8,000']]}
            yTicks={[[1, '1.0'], [1.5, '1.5'], [2, '2.0'], [2.5, '2.5'], [3, '3.0']]}
            xLabel="training step (262,144 tokens each)" yLabel="loss (nats per token)"
            marks={[{ x: 4862, label: 'resumed' }]}
        />
    </Figure>
);

const round = data.round;
const pct = (v) => `${(100 * v).toFixed(v < 0.1 ? 1 : 0)}%`;

export const RopeFigure = () => {
    const [turn, setTurn] = useState(0);
    const rel = round.rel[turn];
    const pos = 50 - Math.max(-5, Math.min(5, rel)) * 9; // word a pulls left
    const close = Math.abs(rel) < Math.LN2;
    const verdict = turn === 0 ? 'Starting position' : close ? 'Too close to call' : `“${rel > 0 ? round.a : round.b}” is ahead`;
    return (
        <Figure caption="Real scores from the Q8_0 model that ships in the app. The rope shows how far the odds have moved from the starting position.">
            <div className="font-sans">
                <p className="text-lg text-fg md:text-xl">{round.frame} <span className="text-accent">____</span></p>
                <ol className="mt-4 min-h-[13.5rem] space-y-1.5 text-sm sm:min-h-[10.5rem]">
                    {round.clues.slice(0, turn).map((c, i) => (
                        <li key={c} className={i === turn - 1 ? 'text-fg' : 'text-dim'}>
                            <span className="mr-2 font-semibold" style={{ color: i % 2 ? C.warm : C.accent }}>{i % 2 ? round.b : round.a}</span>{c}
                        </li>
                    ))}
                    {turn === 0 && <li className="text-dim">No clues yet. The two teams take turns adding a sentence in front.</li>}
                </ol>
                <div className="mt-3 flex justify-between text-sm font-semibold">
                    <span style={{ color: C.accent }}>{round.a} {pct(round.p_a[turn])}</span>
                    <span style={{ color: C.warm }}>{pct(round.p_b[turn])} {round.b}</span>
                </div>
                <div className="relative mt-2 h-8" aria-hidden="true">
                    <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded bg-raised" />
                    <div className="absolute top-1/2 h-4 -translate-y-1/2 rounded bg-line-strong/60" style={{ left: `${50 - Math.LN2 * 9}%`, width: `${Math.LN2 * 18}%` }} />
                    <div className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-base bg-signal transition-[left] duration-500 motion-reduce:transition-none" style={{ left: `${pos}%` }} />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p aria-live="polite" className="text-sm text-muted">{verdict}{turn > 0 && ` · clue ${turn} of ${round.clues.length}`}</p>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setTurn((t) => (t + 1) % (round.clues.length + 1))}>
                        {turn === round.clues.length ? 'Start again' : 'Add the next clue'}
                    </button>
                </div>
            </div>
        </Figure>
    );
};

const screens = [['home', 'Home screen with bears and foxes pulling a rope'], ['game', 'A round of Bears against Foxes'], ['result', 'Round result'], ['story', 'A story page written by the model']];
export const ScreensFigure = () => (
    <Figure caption="The app: home screen, a round in progress, the result, and story mode.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {screens.map(([s, alt]) => <img key={s} src={`/images/blog/edgelm-${s}.webp`} alt={alt} width="400" height="834" loading="lazy" className="h-auto w-full rounded-lg" />)}
        </div>
    </Figure>
);

export const ErrorsFigure = () => (
    <Figure caption="Errors tagged in 60 generated stories. One story can have several, so the counts don't add up to 60.">
        <Bars max={60} rows={[
            { label: 'No tagged error', value: 34, display: '34 of 60', color: C.good },
            { label: 'Contradicts itself', value: 9, display: '9' },
            { label: 'Characters change or swap', value: 8, display: '8' },
            { label: 'Stops abruptly', value: 6, display: '6' },
            { label: 'Gets stuck repeating', value: 5, display: '5' },
            { label: 'Ignores the prompt', value: 3, display: '3' },
            { label: 'Grammar error', value: 3, display: '3' },
        ]} />
    </Figure>
);

export const PhoneSpeedFigure = () => (
    <Figure caption="Writing speed on a Galaxy S24 FE: same app file, same settings, 4 threads, 128-token prompt, median of 5 runs.">
        <Bars rows={[
            { label: 'Cooled (battery started at 33.5 °C)', value: 213.0, display: '213 tokens/s', highlight: true },
            { label: 'Warm (battery started at 37.0 °C)', value: 142.6, display: '143 tokens/s', color: C.warm },
        ]} />
    </Figure>
);
