import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const links = [
    { name: 'Projects', href: '/#projects', id: 'projects' },
    { name: 'Papers', href: '/#paper-visualizations', id: 'paper-visualizations' },
    { name: 'About', href: '/#about', id: 'about' },
    { name: 'Experience', href: '/#experience', id: 'experience' },
    { name: 'Skills', href: '/#skills', id: 'skills' },
    { name: 'Blog', href: '/blog', id: 'blog' },
    { name: 'Certifications', href: '/#certifications', id: 'certifications' },
    { name: 'Contact', href: '/#contact', id: 'contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeId, setActiveId] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();
    const menuRef = useRef(null);
    const buttonRef = useRef(null);
    const isHome = pathname === '/';

    // Transparent over the hero, frosted everywhere else
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Highlight the section currently in view (home page only)
    useEffect(() => {
        if (!isHome) return;
        const sections = links.filter((l) => l.href.startsWith('/#')).map((l) => document.getElementById(l.id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
            },
            { rootMargin: '-40% 0px -55% 0px' },
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [isHome]);

    // Mobile menu: lock page scroll, Esc closes, Tab stays inside, focus returns to the button
    useEffect(() => {
        if (!isOpen) return;
        const button = buttonRef.current;
        document.body.style.overflow = 'hidden';
        menuRef.current?.querySelector('a')?.focus();

        const onKey = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                return;
            }
            if (e.key !== 'Tab') return;
            const items = [button, ...menuRef.current.querySelectorAll('a')].filter(Boolean);
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', onKey);
            button?.focus({ preventScroll: true });
        };
    }, [isOpen]);

    // Close the menu if the viewport grows past the mobile breakpoint
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)');
        const onChange = () => { if (mq.matches) setIsOpen(false); };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    // On the home page scroll directly (works even if the hash is already in the URL)
    const handleHashClick = (e, link) => {
        setIsOpen(false);
        if (isHome) {
            e.preventDefault();
            document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
            window.history.replaceState(null, '', link.href);
        }
    };

    const isActive = (l) => (l.href === '/blog' ? pathname.startsWith('/blog') : isHome && activeId === l.id);

    const solid = scrolled || !isHome || isOpen;

    const barClass = isOpen
        ? 'bg-base border-b border-line'
        : solid
            ? 'bg-base/80 backdrop-blur-md border-b border-line'
            : 'bg-transparent border-b border-transparent';

    const linkProps = (link) => ({
        to: link.href,
        'aria-current': isActive(link) ? (link.href === '/blog' ? 'page' : 'location') : undefined,
        onClick: link.href.startsWith('/#') ? (e) => handleHashClick(e, link) : () => setIsOpen(false),
    });

    return (
        <nav aria-label="Main" className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${barClass}`}>
            <div className="wrap flex h-16 items-center justify-between">
                <Link to="/" aria-label="SSP home" className="text-xl font-semibold tracking-tight">
                    SSP<span className="text-teal">.</span>
                </Link>

                <button
                    ref={buttonRef}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="nav-menu"
                    className="-mr-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
                >
                    {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>

                <ul className="hidden items-center gap-1 text-sm font-medium lg:flex">
                    {links.map((link) => (
                        <li key={link.name}>
                            <Link
                                {...linkProps(link)}
                                className={`inline-block rounded-md px-3 py-2 transition-colors duration-150 ${
                                    isActive(link) ? 'bg-raised text-fg' : 'text-muted hover:bg-raised/60 hover:text-fg'
                                }`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {isOpen && (
                <div
                    id="nav-menu"
                    ref={menuRef}
                    className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-base px-5 pb-10 pt-4 lg:hidden"
                >
                    <ul>
                        {links.map((link) => (
                            <li key={link.name} className="border-b border-line">
                                <Link
                                    {...linkProps(link)}
                                    className={`flex min-h-[56px] items-center justify-between text-xl font-semibold ${isActive(link) ? 'text-teal' : 'text-fg'}`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
