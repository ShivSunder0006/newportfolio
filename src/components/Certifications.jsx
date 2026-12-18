import { motion } from 'framer-motion';
import Tilt from './SafeTilt';
import { ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certs } from '../data/certs';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50, rotateX: -20 },
    visible: { opacity: 1, scale: 1, y: 0, rotateX: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
};

const Certifications = () => (
    <section id="certifications" className="py-20 max-w-6xl mx-auto px-6 overflow-hidden relative">
        <SectionHeading align="center" className="mb-16">Certifications</SectionHeading>

        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-10 perspective-1000 relative z-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
        >
            {certs.map((cert, i) => (
                <motion.div key={cert.name} variants={cardVariants} className="h-full">
                    <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={1000} transitionSpeed={1000} scale={1.02} className="h-full">
                        <div className="bg-card-blue/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-3d-dark flex flex-col h-full transform-style-3d group hover:border-neon-cyan/50 transition-colors duration-500 relative overflow-hidden">
                            <div className={`absolute -inset-20 opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-700 pointer-events-none ${i % 2 === 0 ? 'bg-neon-cyan' : 'bg-neon-indigo'}`}></div>

                            <div className="flex items-start gap-6 relative z-10" style={{ transform: 'translateZ(30px)' }}>
                                <div className="p-3 bg-space-blue rounded-2xl border border-slate-700/50 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    {cert.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors line-clamp-2">{cert.name}</h3>
                                    {cert.issuer && (
                                        <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">{cert.issuer}</p>
                                    )}
                                </div>
                            </div>
                            <div className="mt-auto pt-8 relative z-50" style={{ transform: 'translateZ(40px)' }}>
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 text-sm font-bold w-full bg-space-blue border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 hover:border-neon-cyan shadow-[0_0_15px_rgba(56,189,248,0.1)] hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] px-6 py-3.5 rounded-xl transition-all duration-300 press-effect"
                                >
                                    View Credential <ExternalLink className="w-4 h-4 ml-1" />
                                </a>
                            </div>
                        </div>
                    </Tilt>
                </motion.div>
            ))}
        </motion.div>
    </section>
);

export default Certifications;
