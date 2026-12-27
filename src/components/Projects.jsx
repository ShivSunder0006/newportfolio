import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import { projects } from '../data/projects';

const [lead, ...rest] = projects;

const Projects = () => (
    <section id="projects" aria-labelledby="projects-title" className="section-pad relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(40rem_16rem_at_20%_0%,rgba(76,99,230,0.14),transparent_70%)]" />
        <div className="wrap relative">
            <SectionHeading index="01" eyebrow="Selected work" id="projects-title" className="mb-10 md:mb-12" aside="Language models, computer vision and RAG systems, most with a live demo you can open and try.">
                Featured Projects
            </SectionHeading>

            <Reveal><ProjectCard item={lead} index={0} lead /></Reveal>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {rest.map((p, i) => (
                    <Reveal key={p.title} delay={(i % 2) * 0.08} className="h-full md:last:odd:col-span-2 md:last:odd:mx-auto md:last:odd:w-[calc(50%-0.75rem)]">
                        <ProjectCard item={p} index={i + 1} />
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
