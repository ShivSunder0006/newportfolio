import { useEffect } from 'react';

const DEFAULT_TITLE = 'Shiv Sunder Pradhan | Machine Learning Engineer';

export default function useDocumentMeta(title, description) {
    useEffect(() => {
        document.title = title ? `${title} | Shiv Sunder Pradhan` : DEFAULT_TITLE;
        const meta = document.querySelector('meta[name="description"]');
        const prev = meta?.getAttribute('content');
        if (meta && description) meta.setAttribute('content', description);
        return () => {
            document.title = DEFAULT_TITLE;
            if (meta && prev) meta.setAttribute('content', prev);
        };
    }, [title, description]);
}
