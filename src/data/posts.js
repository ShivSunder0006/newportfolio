export const blogPosts = [
    {
        slug: 'number-plate-detection-from-scratch',
        title: 'Building a Number Plate Detection Model from Scratch with Limited Resources',
        date: '2026-12-18',
        readTime: '14 min read',
        excerpt: 'An engineering journey through CNNs, object detection, dataset refinement, GIoU loss and training under a 4 GB GPU budget.',
        cover: '/images/blog/npd-hero.webp',
        tags: ['Computer Vision', 'CNN', 'Object Detection', 'GIoU'],
    },
    {
        slug: 'demystifying-architectures',
        title: 'Demystifying Complex Architectures: Building Interactive Visualizers for Foundation Models',
        date: '2026-03-31',
        readTime: '6 min read',
        excerpt: 'How to bridge the gap between academic ML research and accessible learning by building interactive visualizers.',
        cover: '/images/blog/architectures-cover.webp',
        tags: ['AI', 'Visualization', 'Streamlit', 'Transformers'],
    },
];

export const formatDate = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
