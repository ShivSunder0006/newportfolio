import { useState, useRef, useEffect, useCallback } from 'react';
import { m, useReducedMotion } from 'framer-motion';

// The hero sentence, drawn the way the papers draw attention: arcs between the words that lean on each other.
// The weights are illustrative (hand-set), not model output.
const words = [
    { t: 'Hi,', soft: true },
    { t: "I'm", soft: true },
    { t: 'Shiv' },
    { t: 'Sunder' },
    { t: 'Pradhan,' },
    { t: 'a', soft: true },
    { t: 'Machine', role: true },
    { t: 'Learning', role: true },
    { t: 'Engineer.', role: true },
];

const links = [
    [0, 1, 0.4], [1, 2, 0.9], [2, 3, 1], [3, 4, 1], [2, 4, 0.6], [4, 8, 0.5],
    [5, 8, 0.5], [6, 7, 1], [7, 8, 1], [6, 8, 0.7], [2, 8, 0.35],
];

const relatedTo = (i) =>
    links.filter(([a, b]) => a === i || b === i).map(([a, b, w]) => ({ j: a === i ? b : a, w }));

const useWide = () => {
    const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const onChange = () => setWide(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return wide;
};

const arcPath = (a, b) => {
    const sameLine = Math.abs(a.top - b.top) < a.h * 0.5;
    if (sameLine) {
        const y = a.top + a.h * 0.16;
        const lift = Math.min(a.h * 0.55, 14 + Math.abs(b.cx - a.cx) * 0.12);
        return `M ${a.cx} ${y} C ${a.cx} ${y - lift * 1.5}, ${b.cx} ${y - lift * 1.5}, ${b.cx} ${y}`;
    }
    const [from, to] = a.top < b.top ? [a, b] : [b, a];
    const y1 = from.top + from.h * 0.9;
    const y2 = to.top + to.h * 0.14;
    const d = (y2 - y1) * 0.55;
    return `M ${from.cx} ${y1} C ${from.cx} ${y1 + d}, ${to.cx} ${y2 - d}, ${to.cx} ${y2}`;
};

const AttentionHeadline = () => {
    const reduced = useReducedMotion();
    const wide = useWide();
    const [active, setActive] = useState(null);
    const [rects, setRects] = useState(null);
    const [focusIndex, setFocusIndex] = useState(0);
    const box = useRef(null);
    const refs = useRef([]);
    const pointerType = useRef('mouse');

    const measure = useCallback(() => {
        if (!box.current) return;
        setRects(refs.current.map((el) => ({
            cx: el.offsetLeft + el.offsetWidth / 2,
            top: el.offsetTop,
            h: el.offsetHeight,
        })));
    }, []);

    useEffect(() => {
        const ro = new ResizeObserver(measure);
        ro.observe(box.current);
        document.fonts?.ready.then(measure);
        return () => ro.disconnect();
    }, [measure]);

    const related = active === null ? [] : relatedTo(active);
    const weightOf = (i) => (i === active ? 1 : related.find((r) => r.j === i)?.w ?? 0);

    const onKeyDown = (e, i) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (i + step + words.length) % words.length;
        setFocusIndex(next);
        refs.current[next]?.focus();
    };

    return (
        <div
            ref={box}
            className="relative pt-6"
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}
        >
            {wide && rects && (
                <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
                    {links.map(([a, b, w], k) => {
                        const isIdleStrong = w >= 1;
                        const involved = active !== null && (a === active || b === active);
                        const opacity = active === null ? (isIdleStrong ? 0.45 : 0) : involved ? Math.max(0.55, w) : 0.08;
                        return (
                            <m.path
                                key={`${a}-${b}`}
                                d={arcPath(rects[a], rects[b])}
                                stroke="#3DDBC6"
                                strokeLinecap="round"
                                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity, strokeWidth: involved ? 1.5 + w * 2.5 : 1.75 }}
                                transition={{
                                    pathLength: { duration: 0.9, delay: reduced ? 0 : 0.7 + k * 0.1, ease: [0.22, 1, 0.36, 1] },
                                    opacity: { duration: 0.2 },
                                    strokeWidth: { duration: 0.2 },
                                }}
                            />
                        );
                    })}
                </svg>
            )}

            <h1 className="display text-[clamp(2rem,4.6vw,3.6rem)]">
                {words.map((w, i) => {
                    const weight = weightOf(i);
                    const dim = active !== null && weight === 0;
                    return (
                        <span key={i}>
                            <button
                                type="button"
                                ref={(el) => { refs.current[i] = el; }}
                                tabIndex={i === focusIndex ? 0 : -1}
                                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}
                                onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(null); }}
                                onPointerDown={(e) => { pointerType.current = e.pointerType; }}
                                onClick={() => { if (pointerType.current !== 'mouse') setActive((a) => (a === i ? null : i)); }}
                                onFocus={() => { setFocusIndex(i); setActive(i); }}
                                onKeyDown={(e) => onKeyDown(e, i)}
                                className={`relative inline-block cursor-default bg-transparent p-0 text-left transition-opacity duration-200 ${
                                    w.soft ? 'text-muted' : w.role ? 'text-accent' : 'text-fg'
                                } ${dim ? 'opacity-40' : 'opacity-100'}`}
                                style={{ font: 'inherit', fontWeight: w.soft ? 400 : undefined, letterSpacing: 'inherit', touchAction: 'manipulation' }}
                            >
                                {w.t}
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-[0.04em] block origin-left bg-teal transition-transform duration-200"
                                    style={{ height: '0.06em', transform: `scaleX(${active !== null && !wide ? weight : i === active ? 1 : 0})` }}
                                />
                            </button>
                            {i < words.length - 1 ? ' ' : ''}
                        </span>
                    );
                })}
            </h1>
        </div>
    );
};

export default AttentionHeadline;
