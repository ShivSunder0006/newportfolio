import { Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { experiences } from '../data/experience';

// Split the description into scannable sentences
const points = (text) => text.split(/(?<=\.)\s+/).filter(Boolean);

const Experience = () => (
    <section id="experience" aria-labelledby="experience-title" className="section-pad bg-surface">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                    <SectionHeading index="04" eyebrow="Where I've worked" id="experience-title" aside="Two internships, from enterprise systems to production-style computer vision.">
                        Work Experience
                    </SectionHeading>
                </div>
            </div>

            <ol className="relative lg:col-span-8">
                <span aria-hidden="true" className="absolute bottom-3 left-[0.6rem] top-3 w-px bg-gradient-to-b from-accent/60 via-line-strong to-transparent" />
                {experiences.map((exp, i) => (
                    <Reveal as="li" key={exp.company} delay={i * 0.08} className="relative pb-6 pl-9 last:pb-0">
                        <span aria-hidden="true" className={`absolute left-0 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-surface ${i === 0 ? 'border-teal' : 'border-accent/70'}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-teal' : 'bg-accent'}`} />
                        </span>
                        <div className="card p-6 md:p-8">
                            <p className="eyebrow mb-3 inline-flex items-center gap-2 rounded-md border border-line-strong bg-raised/60 px-2.5 py-1 text-muted">{exp.duration}</p>
                            <h3 className="h3 text-xl md:text-2xl">{exp.role}</h3>
                            <p className="mt-1 flex items-center gap-2 font-semibold text-accent"><Briefcase className="h-4 w-4" aria-hidden="true" />{exp.company}</p>
                            <ul className="mt-5 space-y-2.5 text-muted">
                                {points(exp.desc).map((t) => (
                                    <li key={t} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />{t}</li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </ol>
        </div>
    </section>
);

export default Experience;
