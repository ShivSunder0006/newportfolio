import { Code2, BrainCircuit, MessagesSquare, ScanEye, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { skillGroups } from '../data/skills';

const icons = { Languages: Code2, 'ML / Deep Learning': BrainCircuit, 'GenAI & NLP': MessagesSquare, 'Computer Vision & OCR': ScanEye, 'Tools & Web': Wrench };
// Bento spans on a 6-column grid (lg), so the cards are not all the same size
const spans = ['lg:col-span-2', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-2', 'lg:col-span-6'];

const Skills = () => (
    <section id="skills" aria-labelledby="skills-title" className="section-pad">
        <div className="wrap">
            <SectionHeading index="05" eyebrow="Toolkit" id="skills-title" className="mb-10" aside="What I reach for, grouped by the kind of problem.">
                My Arsenal
            </SectionHeading>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                {skillGroups.map((group, i) => {
                    const Icon = icons[group.title] ?? Wrench;
                    return (
                        <Reveal key={group.title} delay={(i % 2) * 0.06} className={spans[i] ?? 'lg:col-span-3'}>
                            <section aria-label={group.title} className="card h-full p-5 md:p-6">
                                <h3 className="eyebrow mb-4 flex items-center gap-2.5 text-accent">
                                    <Icon className="h-4 w-4" aria-hidden="true" />{group.title}
                                </h3>
                                <ul className="flex flex-wrap gap-2">
                                    {group.skills.map((s) => (<li key={s} className="chip text-[0.8125rem] text-fg/90">{s}</li>))}
                                </ul>
                            </section>
                        </Reveal>
                    );
                })}
            </div>
        </div>
    </section>
);

export default Skills;
