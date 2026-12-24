import { m } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import AttentionHeadline from './AttentionHeadline';
import NeuralField from './NeuralField';
import { projects } from '../data/projects';
import { papers } from '../data/papers';
import { experiences } from '../data/experience';

const stats = [
    { n: projects.length, label: 'shipped projects' },
    { n: papers.length, label: 'paper visualizations' },
    { n: experiences.length, label: 'engineering internships' },
];

const Hero = () => (
    <section id="hero" className="relative overflow-hidden">
        {/* Layered background: glow, grid, neural field */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60rem_36rem_at_78%_30%,rgba(76,99,230,0.28),transparent_70%),radial-gradient(40rem_28rem_at_8%_90%,rgba(61,219,198,0.10),transparent_70%)]" />
        <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_35%,black,transparent_75%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-base" />
        <NeuralField className="[mask-image:linear-gradient(to_bottom,black_55%,transparent)]" />

        <div className="wrap relative grid items-center gap-12 pb-16 pt-28 md:pb-20 lg:min-h-[min(100svh,50rem)] lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-28">
            <div className="lg:col-span-7">
                <m.p
                    className="eyebrow mb-5 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-card/70 px-3.5 py-1.5 text-muted backdrop-blur"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="h-2 w-2 rounded-full bg-teal shadow-[0_0_8px_#3DDBC6]" aria-hidden="true" />
                    Machine Learning Engineer · NIT Rourkela
                </m.p>

                <AttentionHeadline />

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                    I build <span className="text-fg">computer vision</span>, <span className="text-fg">NLP</span> and <span className="text-fg">RAG</span> systems,
                    and rebuild landmark papers as interactive visualizations you can explore.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <a href="#projects" className="btn btn-primary min-h-[48px] px-6">
                        View Work <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a href="#contact" className="btn btn-ghost min-h-[48px] px-6">
                        <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
                    </a>
                </div>

                <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
                    {stats.map((s) => (
                        <div key={s.label} className="flex items-baseline gap-2.5">
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="text-2xl font-semibold tabular-nums text-fg" aria-hidden="true">{String(s.n).padStart(2, '0')}</dd>
                            <dd className="text-sm text-muted">{s.label}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <m.div
                className="relative mx-auto w-[min(15rem,60vw)] sm:w-[min(18rem,50vw)] lg:col-span-5 lg:w-full lg:max-w-[21rem] lg:justify-self-center"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Soft glow, offset outline and the framed portrait */}
                <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent-strong/45 via-accent-strong/10 to-teal/25 blur-2xl" />
                <div aria-hidden="true" className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-3xl border border-teal/40" />
                <div className="relative rounded-3xl border border-line-strong bg-card p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
                    <img
                        src="/images/avatar.webp"
                        alt="Shiv Sunder Pradhan"
                        width="597"
                        height="896"
                        fetchPriority="high"
                        className="block h-auto w-full rounded-[1.25rem]"
                    />
                </div>
                <span className="chip absolute -left-3 top-8 bg-card/90 backdrop-blur sm:-left-6" aria-hidden="true">Computer Vision</span>
                <span className="chip absolute -right-2 top-1/2 bg-card/90 text-teal backdrop-blur sm:-right-6" aria-hidden="true">RAG</span>
                <span className="chip absolute -left-2 bottom-10 bg-card/90 backdrop-blur sm:-left-5" aria-hidden="true">NLP</span>
            </m.div>
        </div>
    </section>
);

export default Hero;
