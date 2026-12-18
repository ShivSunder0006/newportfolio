import { Link } from 'react-router-dom';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function NotFound({ message = "The page you're looking for doesn't exist." }) {
    useDocumentMeta('Page not found');
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-2xl mx-auto text-center">
            <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-indigo mb-4">404</h1>
            <p className="text-xl text-slate-400 mb-8">{message}</p>
            <Link to="/" className="inline-block px-8 py-3 bg-card-blue border-2 border-neon-cyan text-neon-cyan font-bold rounded-xl shadow-3d-cyan hover-3d press-effect">
                Back to Home
            </Link>
        </div>
    );
}
