import { m, useReducedMotion } from 'framer-motion';

// Fade/slide in once as the block scrolls into view. Renders plain markup under reduced motion.
const Reveal = ({ children, delay = 0, className = '', as = 'div' }) => {
    const reduced = useReducedMotion();
    if (reduced) {
        const Tag = as;
        return <Tag className={className}>{children}</Tag>;
    }
    const Tag = m[as];
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Tag>
    );
};

export default Reveal;
