export const blogPosts = [
    {
        slug: 'demystifying-architectures',
        title: 'Demystifying Complex Architectures: Building Interactive Visualizers for Foundation Models',
        date: '2026-03-31',
        readTime: '6 min read',
        excerpt: 'How to bridge the gap between academic ML research and accessible learning by building interactive visualizers.',
        tags: ['AI', 'Visualization', 'Streamlit', 'Transformers'],
    },
];

export const formatDate = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
