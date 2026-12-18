import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import ShowMoreButton from './ShowMoreButton';
import { projects } from '../data/projects';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15, scale: 0.9 },
    visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
};

const Projects = () => {
    const [showAll, setShowAll] = useState(false);
    const displayed = showAll ? projects : projects.slice(0, 4);

    return (
        <section id="projects" className="py-20 max-w-6xl mx-auto px-6">
            <SectionHeading>Featured Projects</SectionHeading>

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
                            style={{ zIndex: projects.length - i }}
                        >
                            <ProjectCard item={p} Icon={Code2} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {projects.length > 4 && <ShowMoreButton expanded={showAll} onClick={() => setShowAll(!showAll)} />}
        </section>
    );
};

export default Projects;
