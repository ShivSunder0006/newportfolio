import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

const ShowMoreButton = ({ expanded, onClick }) => (
    <motion.div layout className="mt-16 flex justify-center">
        <button
            onClick={onClick}
            aria-expanded={expanded}
            className="group relative px-8 py-3 rounded-full bg-space-blue/50 border border-neon-cyan/50 text-neon-cyan font-bold overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] flex items-center gap-2"
        >
            <div className="absolute inset-0 bg-neon-cyan/10 group-hover:bg-neon-cyan/20 transition-colors"></div>
            <span className="relative z-10">{expanded ? 'Show Less' : 'Show More'}</span>
            {expanded
                ? <ChevronUp className="relative z-10 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                : <ChevronDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />}
        </button>
    </motion.div>
);

export default ShowMoreButton;
