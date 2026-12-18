import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => (
    <footer className="text-center py-8 text-slate-500 text-sm border-t border-card-blue mt-20">
        <div className="flex justify-center gap-5 mb-4">
            <a href="https://github.com/ShivSunder0006" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-neon-cyan transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/shiv-sunder-pradhan-1a0a81194/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-neon-indigo transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:shivsunderpradhan12@gmail.com" aria-label="Email" className="hover:text-neon-cyan transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
        <p>© {new Date().getFullYear()} Shiv Sunder Pradhan. Built with React, Vite & Tailwind.</p>
    </footer>
);

export default Footer;
