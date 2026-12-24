import { Link } from 'react-router-dom';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function NotFound({ message = "The page you're looking for doesn't exist." }) {
    useDocumentMeta('Page not found');
    return (
        <div className="wrap min-h-[80vh] pb-24 pt-40">
            <p className="eyebrow mb-6 text-muted">Error</p>
            <h1 className="display text-[clamp(5rem,16vw,10rem)] text-accent">404</h1>
            <p className="mt-6 max-w-md text-xl text-muted">{message}</p>
            <Link to="/" className="btn btn-primary mt-10">Back to Home</Link>
        </div>
    );
}
