import {
    Code2, Database, Terminal, GitBranch, Github, Boxes,
    BrainCircuit, Cpu, Network, LineChart, FileText, Camera, ScanText, FileJson,
} from 'lucide-react';

const c = 'w-4 h-4 text-neon-cyan/70';
const i = 'w-4 h-4 text-neon-indigo/70';

export const skillGroups = [
    {
        title: 'Languages',
        skills: [
            { name: 'Python', icon: <Terminal className={c} /> },
            { name: 'C++', icon: <Code2 className={i} /> },
            { name: 'C', icon: <Code2 className={c} /> },
            { name: 'SQL', icon: <Database className={i} /> },
        ],
    },
    {
        title: 'ML / Deep Learning',
        skills: [
            { name: 'Machine Learning', icon: <BrainCircuit className={c} /> },
            { name: 'Deep Learning', icon: <BrainCircuit className={i} /> },
            { name: 'PyTorch', icon: <Cpu className={c} /> },
            { name: 'TensorFlow', icon: <Cpu className={i} /> },
            { name: 'CNN', icon: <Network className={c} /> },
            { name: 'GAN', icon: <BrainCircuit className={i} /> },
            { name: 'Time Series', icon: <LineChart className={c} /> },
        ],
    },
    {
        title: 'GenAI & NLP',
        skills: [
            { name: 'Transformers', icon: <Network className={i} /> },
            { name: 'LangChain', icon: <Network className={c} /> },
            { name: 'LangGraph', icon: <Network className={i} /> },
            { name: 'RAG', icon: <Database className={c} /> },
            { name: 'Embeddings', icon: <Database className={i} /> },
            { name: 'FAISS', icon: <Database className={c} /> },
            { name: 'BM25', icon: <Database className={i} /> },
            { name: 'NLTK', icon: <FileText className={c} /> },
            { name: 'Natural Language Processing', icon: <FileText className={i} /> },
        ],
    },
    {
        title: 'Computer Vision & OCR',
        skills: [
            { name: 'Computer Vision', icon: <Camera className={i} /> },
            { name: 'YOLO', icon: <Camera className={c} /> },
            { name: 'OCR', icon: <ScanText className={i} /> },
            { name: 'EasyOCR', icon: <ScanText className={c} /> },
            { name: 'Unstructured', icon: <FileJson className={i} /> },
        ],
    },
    {
        title: 'Tools & Web',
        skills: [
            { name: 'Git', icon: <GitBranch className={c} /> },
            { name: 'GitHub', icon: <Github className={i} /> },
            { name: 'MLOps', icon: <Terminal className={c} /> },
            { name: 'Gradio', icon: <Boxes className={i} /> },
            { name: 'ReactJs', icon: <Boxes className={c} /> },
        ],
    },
];
