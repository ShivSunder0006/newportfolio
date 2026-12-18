import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import ShowMoreButton from './ShowMoreButton';
import { papers } from '../data/papers';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15, scale: 0.9 },
    visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
};

const PaperVisualizations = () => {
    const [showAll, setShowAll] = useState(false);
    const displayed = showAll ? papers : papers.slice(0, 2);

    return (
        <section id="paper-visualizations" className="py-20 max-w-6xl mx-auto px-6">
            <SectionHeading>Paper Visualizations</SectionHeading>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-10 perspective-1000"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                layout
            >
                <AnimatePresence mode="popLayout">
                    {displayed.map((p, i) => (
                        <motion.div
                            key={p.title}
                            variants={cardVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            layout
                            style={{ zIndex: papers.length - i }}
                        >
                            <ProjectCard item={p} Icon={BookOpen} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {papers.length > 2 && <ShowMoreButton expanded={showAll} onClick={() => setShowAll(!showAll)} />}
        </section>
    );
};

export default PaperVisualizations;
