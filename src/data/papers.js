export const papers = [
    {
        title: 'ResNet 18 Architecture',
        figure: 'resnet',
        preview: 'The identity shortcut carries x around two layers and adds it back as F(x) + x.',
        desc: 'An interactive replication of Deep Residual Learning for Image Recognition, demonstrating identity shortcut connections.',
        tags: ['Computer Vision', 'PyTorch', 'CNN', 'Deep Learning'],
        liveDemo: 'https://huggingface.co/spaces/shivsunder0006/ResNet18',
        git: 'https://github.com/ShivSunder0006/ResNet18',
    },
    {
        title: 'Attention Is All You Need',
        figure: 'attention',
        preview: 'Each attention head scores Q against K, and the heads are concatenated and projected.',
        desc: 'Interactive visualization of the Transformer architecture, showcasing the multi-head self-attention mechanisms and encoder-decoder stack.',
        tags: ['NLP', 'Transformers', 'PyTorch', 'Attention'],
        liveDemo: 'https://huggingface.co/spaces/shivsunder0006/AIAYN',
        git: 'https://github.com/ShivSunder0006/AttentionIsAllYouNeed',
    },
    {
        title: 'LoRA: Low-Rank Adaptation',
        figure: 'lora',
        preview: 'The frozen weight W stays put; only the small low-rank matrices B and A are trained.',
        desc: 'Interactive visualization and implementation of Low-Rank Adaptation of Large Language Models.',
        tags: ['LLM', 'Fine-Tuning', 'Transformers'],
        liveDemo: 'https://huggingface.co/spaces/shivsunder0006/LoRA',
        git: 'https://github.com/ShivSunder0006/loRA',
    },
];
