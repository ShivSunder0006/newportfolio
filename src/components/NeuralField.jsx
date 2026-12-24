import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// A sparse, drifting node graph behind the hero. Pauses off-screen and when the tab is hidden;
// draws a single static frame under reduced motion. Nodes near the pointer light up.
const NeuralField = ({ className = '' }) => {
    const canvasRef = useRef(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let w = 0, h = 0, nodes = [], raf = 0, visible = true;
        const pointer = { x: -9999, y: -9999 };

        const resize = () => {
            const r = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width; h = r.height;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.round(Math.min(64, Math.max(20, (w * h) / 24000)));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
                r: 1 + Math.random() * 1.3, teal: Math.random() < 0.18,
            }));
            draw(false);
        };

        const draw = (step) => {
            ctx.clearRect(0, 0, w, h);
            const maxD = Math.min(150, Math.max(90, w / 7));
            for (const n of nodes) {
                if (step) {
                    n.x += n.vx; n.y += n.vy;
                    if (n.x < 0 || n.x > w) n.vx *= -1;
                    if (n.y < 0 || n.y > h) n.vy *= -1;
                }
            }
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < maxD) {
                        ctx.strokeStyle = `rgba(140,165,255,${(1 - d / maxD) * 0.28})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
                if (dp < 170) {
                    ctx.strokeStyle = `rgba(61,219,198,${(1 - dp / 170) * 0.55})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
                }
            }
            for (const n of nodes) {
                ctx.fillStyle = n.teal ? 'rgba(61,219,198,0.85)' : 'rgba(170,190,255,0.7)';
                ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
            }
        };

        const loop = () => {
            raf = 0;
            if (!visible || document.hidden) return;
            draw(true);
            raf = requestAnimationFrame(loop);
        };
        const start = () => { if (!reduced && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };

        const onMove = (e) => {
            const r = canvas.getBoundingClientRect();
            pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
        };
        const onLeave = () => { pointer.x = pointer.y = -9999; };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start(); else { cancelAnimationFrame(raf); raf = 0; }
        });
        io.observe(canvas);
        document.addEventListener('visibilitychange', start);
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (finePointer && !reduced) {
            window.addEventListener('pointermove', onMove, { passive: true });
            document.addEventListener('pointerleave', onLeave);
        }
        start();

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect(); io.disconnect();
            document.removeEventListener('visibilitychange', start);
            window.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerleave', onLeave);
        };
    }, [reduced]);

    return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};

export default NeuralField;
