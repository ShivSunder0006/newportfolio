import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { socials } from '../data/links';

const icons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };

// Single source for GitHub / LinkedIn / email links (used by Contact and Footer)
const SocialLinks = ({ showEmailAddress = false, className = '' }) => (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
        {socials.map((s) => {
            const external = s.href.startsWith('http');
            const Icon = icons[s.name];
            return (
                <li key={s.name}>
                    <a
                        href={s.href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="inline-flex min-h-[44px] items-center gap-2 font-medium text-muted transition-colors hover:text-fg"
                    >
                        {Icon && <Icon className="h-4 w-4 text-accent" aria-hidden="true" />}
                        <span className="link-draw">{showEmailAddress && s.label ? s.label : s.name}</span>
                        {external && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    </a>
                </li>
            );
        })}
    </ul>
);

export default SocialLinks;
