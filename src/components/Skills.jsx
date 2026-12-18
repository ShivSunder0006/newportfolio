import { motion } from 'framer-motion';
import Tilt from './SafeTilt';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/skills';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, z: -50, rotateX: 45 },
    visible: { opacity: 1, scale: 1, z: 0, rotateX: 0, transition: { type: 'spring', stiffness: 150, damping: 10 } },
};

const Skills = () => (
    <section id="skills" className="py-20 max-w-5xl mx-auto px-6 overflow-hidden">
        <SectionHeading align="right" color="indigo">My Arsenal</SectionHeading>

        <div className="space-y-8">
            {skillGroups.map((group) => (
                <div key={group.title}>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3 md:text-right">{group.title}</h3>
                    <motion.div
                        className="flex flex-wrap gap-4 md:justify-end perspective-1000"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                    >
                        {group.skills.map((skill) => (
                            <motion.div key={skill.name} variants={itemVariants} style={{ transformStyle: 'preserve-3d' }}>
                                <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={800} transitionSpeed={1500} scale={1.1}>
                                    <span
                                        className="px-5 py-2.5 bg-card-blue text-slate-300 text-sm font-semibold rounded-full border border-slate-700/80 shadow-3d-dark hover-3d press-effect cursor-default select-none group relative overflow-hidden flex items-center gap-2 hover:border-neon-cyan/50 hover:text-white transition-colors transform-style-3d bg-opacity-80 backdrop-blur-sm"
                                        style={{ transform: 'translateZ(20px)' }}
                                    >
                                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-cyan/20 to-neon-indigo/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out"></span>
                                        <div className="relative z-10 group-hover:scale-110 transition-transform duration-300" style={{ transform: 'translateZ(30px)' }}>
                                            {skill.icon}
                                        </div>
                                        <span className="relative z-10" style={{ transform: 'translateZ(10px)' }}>{skill.name}</span>
                                    </span>
                                </Tilt>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            ))}
        </div>
    </section>
);

export default Skills;
