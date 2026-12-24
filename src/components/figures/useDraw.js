import { useReducedMotion } from 'framer-motion';

// Props that make an SVG stroke draw itself once when scrolled into view
export default function useDraw() {
    const reduced = useReducedMotion();
    return (delay = 0, duration = 0.9) => ({
        initial: reduced ? false : { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, margin: '-12% 0px' },
        transition: { duration, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
    });
}
