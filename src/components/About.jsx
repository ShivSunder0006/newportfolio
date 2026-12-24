import { GraduationCap, Eye, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const facts = [
    { icon: GraduationCap, label: 'Background', text: 'Graduate of NIT Rourkela, with a foundation in competitive programming, data structures and algorithms, and web development.' },
    { icon: Eye, label: 'Interests', text: 'Computer vision, NLP and retrieval-augmented generation, plus time-series analysis.' },
    { icon: Wrench, label: 'How I work', text: 'Read the paper, rebuild it, and ship a demo that anyone can open. I learn quickly and enjoy turning theory into something people can use.' },
];

const About = () => (
    <section id="about" aria-labelledby="about-title" className="section-pad">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
                <SectionHeading index="03" eyebrow="Background" id="about-title">About Me</SectionHeading>
                <Reveal>
                    <p className="mt-6 font-serif text-xl leading-relaxed text-fg md:text-2xl">
                        I'm a machine learning engineer who likes making models <em className="text-accent not-italic">understandable</em>: building them, deploying them, and explaining how they work.
                    </p>
                </Reveal>
            </div>

            <ul className="grid gap-4 lg:col-span-7">
                {facts.map((f, i) => (
                    <Reveal as="li" key={f.label} delay={i * 0.07}>
                        <div className="card flex gap-4 p-5 md:gap-5 md:p-6">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-raised text-accent">
                                <f.icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="eyebrow mb-1.5 text-accent">{f.label}</h3>
                                <p className="text-muted">{f.text}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </ul>
        </div>
    </section>
);

export default About;
