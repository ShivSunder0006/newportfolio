import { Github, ExternalLink } from 'lucide-react';
import Tilt from './SafeTilt';

const ProjectCard = ({ item, Icon }) => (
    <Tilt
        tiltMaxAngleX={1}
        tiltMaxAngleY={1}
        perspective={1000}
        transitionSpeed={1000}
        scale={1.01}
        gyroscope={false}
        className="h-full"
    >
        <div className="bg-card-blue border border-slate-700/50 rounded-2xl overflow-hidden shadow-3d-dark flex flex-col group h-full transform-style-3d">
            <div className="h-56 w-full relative border-b border-slate-700/50 overflow-hidden transform-style-3d" style={{ transform: 'translateZ(40px)' }}>
                <img
                    src={item.image}
                    alt={item.title}
                    width="640"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-space-blue/60 group-hover:bg-transparent transition-all duration-300 flex items-center justify-center">
                    <Icon aria-hidden="true" className="w-16 h-16 text-white/50 group-hover:text-neon-cyan transition-all duration-500 group-hover:scale-125 drop-shadow-md" style={{ transform: 'translateZ(60px)' }} />
                </div>
            </div>
            <div className="p-8 flex-1 flex flex-col transform-style-3d" style={{ transform: 'translateZ(30px)' }}>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors" style={{ transform: 'translateZ(20px)' }}>{item.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
                    {item.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6" style={{ transform: 'translateZ(15px)' }}>
                    {item.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-space-blue border border-neon-cyan/20 rounded-md text-xs text-neon-cyan shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)]">
                            {tag}
                        </span>
                    ))}
                </div>
                {(item.git || item.liveDemo) && (
                    <div className="flex gap-4 mt-auto pt-4 relative z-50 pointer-events-auto">
                        {item.git && (
                            <a href={item.git} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-neon-cyan bg-slate-800/40 hover:bg-slate-700/60 px-4 py-2.5 rounded-xl transition-all duration-300 press-effect border border-slate-700/50 hover:border-neon-cyan/50 shadow-lg">
                                <Github className="w-4 h-4" /> Code
                            </a>
                        )}
                        {item.liveDemo && (
                            <a href={item.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-neon-indigo hover:text-white bg-neon-indigo/10 hover:bg-neon-indigo/20 px-4 py-2.5 rounded-xl transition-all duration-300 press-effect ml-auto border border-neon-indigo/20 hover:border-neon-indigo/50 shadow-lg">
                                Live Demo <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    </Tilt>
);

export default ProjectCard;
