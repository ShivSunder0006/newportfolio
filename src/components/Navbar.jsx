import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const links = [
    { name: 'About', href: '/#about', id: 'about' },
    { name: 'Experience', href: '/#experience', id: 'experience' },
    { name: 'Skills', href: '/#skills', id: 'skills' },
    { name: 'Projects', href: '/#projects', id: 'projects' },
    { name: 'Papers', href: '/#paper-visualizations', id: 'paper-visualizations' },
    { name: 'Blog', href: '/blog', id: 'blog' },
    { name: 'Certifications', href: '/#certifications', id: 'certifications' },
    { name: 'Contact', href: '/#contact', id: 'contact' },
];

const linkClass = (active) =>
    `block py-2 px-3 transition-colors duration-300 rounded lg:p-0 press-effect hover:text-neon-cyan ${active ? 'text-neon-cyan' : 'text-slate-300'}`;

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeId, setActiveId] = useState(null);
    const { pathname } = useLocation();

    // Highlight the section currently in view (home page only)
    useEffect(() => {
        if (pathname !== '/') return;
        const sections = links.filter((l) => l.href.startsWith('/#')).map((l) => document.getElementById(l.id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
            },
            { rootMargin: '-40% 0px -55% 0px' },
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [pathname]);

    // On the home page scroll directly (works even if the hash is already in the URL)
    const handleHashClick = (e, link) => {
        setIsOpen(false);
        if (pathname === '/') {
            e.preventDefault();
            document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
            window.history.replaceState(null, '', link.href);
        }
    };

    const isActive = (l) => (l.href === '/blog' ? pathname.startsWith('/blog') : pathname === '/' && activeId === l.id);

    return (
        <nav aria-label="Main" className="fixed w-full z-50 top-0 start-0 border-b border-card-blue bg-space-blue/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
                <Link to="/" aria-label="Home" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-bold whitespace-nowrap text-neon-cyan tracking-wider drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">
                        SSP.
                    </span>
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="nav-menu"
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-slate-400 rounded-lg lg:hidden hover:bg-card-blue focus:outline-none focus:ring-2 focus:ring-neon-cyan"
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
                <div id="nav-menu" className={`${isOpen ? 'block' : 'hidden'} w-full lg:block lg:w-auto`}>
                    <ul className="font-medium flex flex-col p-4 lg:p-0 mt-4 border border-card-blue rounded-lg lg:flex-row lg:space-x-8 rtl:space-x-reverse lg:mt-0 lg:border-0">
                        {links.map((link) => (
                            <li key={link.name}>
                                {link.href.startsWith('/#') ? (
                                    <Link
                                        to={link.href}
                                        aria-current={isActive(link) ? 'location' : undefined}
                                        className={linkClass(isActive(link))}
                                        onClick={(e) => handleHashClick(e, link)}
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <Link
                                        to={link.href}
                                        aria-current={isActive(link) ? 'page' : undefined}
                                        className={linkClass(isActive(link))}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
