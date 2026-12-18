import { motion } from 'framer-motion';

const bar = {
    cyan: 'bg-neon-cyan shadow-[0_0_10px_rgba(56,189,248,0.8)]',
    indigo: 'bg-neon-indigo shadow-[0_0_10px_rgba(129,140,248,0.8)]',
};

const SectionHeading = ({ children, align = 'left', color = 'cyan', className = 'mb-12' }) => {
    const justify = align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : '';
    return (
        <motion.h2
            initial={{ opacity: 0, x: align === 'right' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl md:text-4xl font-bold text-white flex items-center gap-4 relative z-10 ${justify} ${className}`}
        >
            {align !== 'right' && <span className={`w-16 h-1 hidden md:block rounded-full ${bar[color]}`} />}
            {children}
            {align !== 'left' && (
                <span className={`w-16 h-1 hidden md:block rounded-full ${bar[align === 'center' ? 'indigo' : color]}`} />
            )}
        </motion.h2>
    );
};

export default SectionHeading;
