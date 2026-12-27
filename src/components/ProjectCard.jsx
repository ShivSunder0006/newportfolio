import { ArrowUpRight, Box, Github, Play } from 'lucide-react';

// Names the destination so the link target is clear before clicking
const host = (url) => {
    const h = new URL(url).hostname.replace(/^www\./, '');
    if (h.includes('huggingface')) return 'Hugging Face';
    if (h.includes('github')) return 'GitHub';
    return h;
};

export const ProjectLinks = ({ item, className = '' }) => (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
        {item.liveDemo && (
            <a href={item.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Live Demo
                <span className="text-xs font-normal text-white/75">· {host(item.liveDemo)}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
        )}
        {item.model && (
            <a href={item.model} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <Box className="h-4 w-4" aria-hidden="true" />
                Model
                <span className="text-xs font-normal text-white/75">· {host(item.model)}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
        )}
        {item.git && (
            <a href={item.git} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                <Github className="h-4 w-4" aria-hidden="true" />
                Code
                <span className="text-xs font-normal text-muted">· {host(item.git)}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
        )}
    </div>
);

export const Tags = ({ tags }) => (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
        {tags.map((t) => (<li key={t} className="chip">{t}</li>))}
    </ul>
);

// One project: image on top (or beside, for the lead), then title, description, tags and always-visible links.
const ProjectCard = ({ item, index, lead = false }) => (
    <article className={`card card-lift group flex h-full overflow-hidden ${lead ? 'flex-col lg:flex-row' : 'flex-col'}`}>
        <a
            href={item.liveDemo ?? item.model}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className={`relative block shrink-0 overflow-hidden bg-surface ${lead ? 'lg:w-[48%]' : ''}`}
        >
            <img
                src={item.image}
                alt=""
                width="640"
                height="640"
                loading={lead ? 'eager' : 'lazy'}
                decoding="async"
                className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] ${lead ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]' : 'aspect-[4/3]'}`}
                style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
            />
            {/* Light fade at the edge that meets the text, so the colour image blends into the card */}
            <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${lead ? 'bg-gradient-to-t from-card/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-card/70' : 'bg-gradient-to-t from-card/70 via-transparent to-transparent'}`} />
            {lead && <span className="eyebrow absolute left-4 top-4 rounded-md border border-teal/40 bg-base/80 px-2.5 py-1 text-teal backdrop-blur">Featured</span>}
        </a>
        <div className={`flex flex-1 flex-col p-6 ${lead ? 'justify-center md:p-8 lg:p-10' : ''}`}>
            <p className="eyebrow mb-3 text-dim"><span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span></p>
            <h3 className={`h3 ${lead ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>{item.title}</h3>
            <p className={`mt-3 text-muted ${lead ? 'text-base md:text-lg' : ''}`}>{item.desc}</p>
            <div className="mt-5"><Tags tags={item.tags} /></div>
            <ProjectLinks item={item} className={lead ? 'pt-7' : 'mt-auto pt-6'} />
        </div>
    </article>
);

export default ProjectCard;
