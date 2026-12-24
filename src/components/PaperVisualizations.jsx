import { Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { Tags, ProjectLinks } from './ProjectCard';
import ResNetFigure from './figures/ResNetFigure';
import AttentionFigure from './figures/AttentionFigure';
import LoraFigure from './figures/LoraFigure';
import { papers } from '../data/papers';

const figures = { resnet: ResNetFigure, attention: AttentionFigure, lora: LoraFigure };

const PaperVisualizations = () => (
    <section id="paper-visualizations" aria-labelledby="papers-title" className="section-pad relative overflow-hidden bg-surface">
        <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="wrap relative">
            <div className="mb-10 grid items-end gap-6 md:mb-14 lg:grid-cols-12">
                <SectionHeading index="02" eyebrow="Reading, rebuilt" id="papers-title" className="lg:col-span-7">
                    Paper Visualizations
                </SectionHeading>
                <p className="flex items-start gap-3 text-muted lg:col-span-5">
                    <Sparkles className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <span>Three landmark papers rebuilt as interactive Spaces. Each panel previews the core idea; open the live demo to explore the model yourself.</span>
                </p>
            </div>

            <div className="space-y-6">
                {papers.map((p, i) => {
                    const Figure = figures[p.figure];
                    return (
                        <Reveal key={p.title}>
                            <article className="card grid overflow-hidden lg:grid-cols-12">
                                <div className={`flex flex-col p-6 md:p-8 lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <p className="eyebrow mb-3 text-dim"><span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span> · Interactive paper</p>
                                    <h3 className="h3 text-2xl md:text-3xl">{p.title}</h3>
                                    <p className="mt-3 text-muted">{p.desc}</p>
                                    <p className="mt-4 rounded-lg border border-teal/25 bg-teal/5 px-4 py-3 text-sm text-fg">
                                        <span className="eyebrow mr-2 text-teal">In the figure</span>{p.preview}
                                    </p>
                                    <div className="mt-5"><Tags tags={p.tags} /></div>
                                    <ProjectLinks item={p} className="mt-auto pt-6" />
                                </div>
                                <div className={`grid-bg flex items-center justify-center border-t border-line bg-base/60 p-6 md:p-10 lg:col-span-7 lg:border-t-0 ${i % 2 === 1 ? 'lg:order-1 lg:border-r' : 'lg:border-l'}`}>
                                    <div className="w-full max-w-xl"><Figure /></div>
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </div>
    </section>
);

export default PaperVisualizations;
