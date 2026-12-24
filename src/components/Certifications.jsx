import { Award, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certs } from '../data/certs';

// Deliberately compact: a quiet strip, not another full section
const Certifications = () => (
    <section id="certifications" aria-labelledby="certs-title" className="py-12 md:py-16">
        <div className="wrap grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <SectionHeading index="07" eyebrow="Credentials" id="certs-title" className="lg:col-span-4">Certifications</SectionHeading>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                {certs.map((cert) => (
                    <li key={cert.name}>
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="card card-lift group flex h-full items-start gap-4 p-4 md:p-5">
                            <Award className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden="true" />
                            <span className="min-w-0 flex-1">
                                <span className="block font-semibold leading-snug">{cert.name}</span>
                                <span className="eyebrow mt-1 block text-dim">{cert.issuer}</span>
                            </span>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                            <span className="sr-only">View credential</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Certifications;
