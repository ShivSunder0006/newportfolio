export const blogPosts = [
    {
        slug: 'edgelm-100m-from-scratch',
        title: 'I Trained a 100M-Parameter Language Model on Free GPUs and Put It on My Phone',
        date: '2026-12-27',
        readTime: '10 min read',
        excerpt: 'Data, tokenizer, training on free Kaggle GPUs, quantization and an offline Android game, including the tests that failed.',
        cover: '/images/blog/edgelm-cover.webp',
        tags: ['Language Models', 'PyTorch', 'Quantization', 'Android'],
    },
    {
        slug: 'language-model-as-a-compressor',
        title: 'My Language Model Is Also a Text Compressor',
        date: '2026-12-27',
        readTime: '8 min read',
        excerpt: 'Pairing EdgeLM-100M with an arithmetic coder to compress stories losslessly, and what happens when the text is not a story.',
        cover: '/images/blog/compression-cover.webp',
        tags: ['Compression', 'Language Models', 'Information Theory'],
    },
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
