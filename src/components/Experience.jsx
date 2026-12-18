import { motion } from 'framer-motion';
import Tilt from './SafeTilt';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/experience';

const timelineVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -50, rotateY: -15 },
    visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.8, type: 'spring', stiffness: 80 } },
};

const Experience = () => (
    <section id="experience" className="py-20 max-w-5xl mx-auto px-6 overflow-hidden">
        <SectionHeading color="indigo">Work Experience</SectionHeading>

        <motion.div
            className="relative space-y-8 before:-left-4 md:before:left-1/2 before:absolute before:top-0 before:w-1 before:h-full before:bg-card-blue before:-translate-x-1/2 rounded-full perspective-1000"
            variants={timelineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
        >
            {experiences.map((exp, i) => (
                <motion.div
                    key={exp.company}
                    variants={itemVariants}
                    className={`relative flex flex-col md:flex-row items-center justify-between md:justify-normal md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:self-start' : 'md:pl-12 md:self-end md:ml-auto'} group`}
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    <div className={`absolute left-[-2rem] ${i % 2 === 0 ? 'md:left-auto md:right-[-20px]' : 'md:hidden'} w-10 h-10 rounded-full bg-space-blue border-4 border-neon-cyan z-10 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.6)]`}>
                        <div className="w-3 h-3 bg-neon-cyan rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    </div>
                    {i % 2 !== 0 && (
                        <div className="hidden md:flex absolute left-[-20px] w-10 h-10 rounded-full bg-space-blue border-4 border-neon-indigo z-10 items-center justify-center shadow-[0_0_15px_rgba(129,140,248,0.6)]">
                            <div className="w-3 h-3 bg-neon-indigo rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                        </div>
                    )}

                    <Tilt
                        tiltMaxAngleX={8}
                        tiltMaxAngleY={8}
                        perspective={1000}
                        transitionSpeed={1000}
                        scale={1.02}
                        className={`w-full ${i % 2 === 0 ? '' : 'ml-4 md:ml-0'}`}
                    >
                        <div className="w-full bg-card-blue border border-slate-700/50 p-6 rounded-2xl shadow-3d-dark transform-style-3d group-hover:border-neon-cyan/50 transition-colors">
                            <div className="flex items-center gap-3 mb-2" style={{ transform: 'translateZ(30px)' }}>
                                <div className="p-2 bg-space-blue rounded-lg shadow-inner">{exp.icon}</div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <h4 className="text-neon-cyan text-sm">{exp.company}</h4>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 mb-4" style={{ transform: 'translateZ(10px)' }}>{exp.duration}</p>
                            <p className="text-slate-400 text-sm leading-relaxed" style={{ transform: 'translateZ(20px)' }}>{exp.desc}</p>
                        </div>
                    </Tilt>
                </motion.div>
            ))}
        </motion.div>
    </section>
);

export default Experience;
