import SocialLinks from './SocialLinks';

const Footer = () => (
    <footer className="border-t border-line bg-surface">
        <div className="wrap flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Shiv Sunder Pradhan. Built with React, Vite & Tailwind.</p>
            <SocialLinks />
        </div>
    </footer>
);

export default Footer;
