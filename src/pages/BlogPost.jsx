import { Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { MDXProvider } from '@mdx-js/react';
import 'highlight.js/styles/atom-one-dark.css';
import MermaidChart from '../components/MermaidChart';
import InteractiveHeatmap from '../components/InteractiveHeatmap';
import { BaselineCnnFigure, YoloConceptFigure, ArchCompareFigure, GiouFigure, FilterSplitFigure, Figure } from '../components/figures/PlateFigures';
import NotFound from './NotFound';
import { blogPosts, formatDate } from '../data/posts';
import useDocumentMeta from '../hooks/useDocumentMeta';

// Build the lazy components once at module level (not during render)
const postModules = import.meta.glob('../content/blog/*.mdx');
const postComponents = Object.fromEntries(
  Object.entries(postModules).map(([path, loader]) => [
    path.match(/([^/]+)\.mdx$/)[1],
    lazy(loader),
  ]),
);

// Custom MDX components: long-form serif body, sans headings, one measure
const components = {
  h1: (props) => <h2 className="h3 mb-6 mt-14 text-3xl" {...props} />,
  h2: (props) => <h2 className="h3 mb-5 mt-16 border-t border-line pt-8 text-2xl md:text-3xl" {...props} />,
  h3: (props) => <h3 className="h3 mb-4 mt-10 text-xl md:text-2xl" {...props} />,
  p: (props) => <p className="mb-6 font-serif text-lg leading-[1.75] text-fg/90 md:text-xl" {...props} />,
  a: (props) => <a className="link-draw font-semibold text-accent underline decoration-accent/40 underline-offset-4" {...props} />,
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  hr: () => <hr className="my-12 border-line" />,
  ul: (props) => <ul className="mb-6 list-disc space-y-2.5 pl-6 font-serif text-lg leading-[1.7] text-fg/90 marker:text-accent md:text-xl" {...props} />,
  ol: (props) => <ol className="mb-6 list-decimal space-y-2.5 pl-6 font-serif text-lg leading-[1.7] text-fg/90 marker:font-sans marker:font-bold marker:text-accent md:text-xl" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-8 rounded-r-lg border-l-4 border-accent bg-card py-4 pl-6 pr-4 [&>p]:mb-0 [&>p]:text-base" {...props} />
  ),
  pre: (props) => <pre className="custom-scrollbar my-8 overflow-x-auto rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed md:p-6" {...props} />,
  code: (props) => {
    const isInline = !props.className;
    return isInline ? (
      <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-[0.85em] text-accent" {...props} />
    ) : (
      <code className="font-mono text-sm" {...props} />
    );
  },
  img: (props) => (
    <img className="mx-auto my-8 h-auto max-w-full rounded-xl border border-line" {...props} />
  ),
  MermaidChart,
  InteractiveHeatmap,
  BaselineCnnFigure: () => <Figure caption="The baseline CNN, drawn from its code: four conv + max-pool stages, then dense layers ending in four box values."><BaselineCnnFigure /></Figure>,
  YoloConceptFigure: () => <Figure caption="The YOLO idea in one picture. My model skips the grid and regresses a single box directly."><YoloConceptFigure /></Figure>,
  ArchCompareFigure: () => <Figure caption="YOLOv8 versus the final custom CNN: what was kept, simplified and removed."><ArchCompareFigure /></Figure>,
  GiouFigure: () => <Figure caption="GIoU adds the smallest enclosing box, so even disjoint boxes get a useful gradient."><GiouFigure /></Figure>,
  FilterSplitFigure: () => <Figure caption="Effect of the coordinate filter and the resulting 70/20/10 split."><FilterSplitFigure /></Figure>,
  table: (props) => <div className="custom-scrollbar mb-8 overflow-x-auto"><table className="w-full border-collapse text-left" {...props} /></div>,
  th: (props) => <th className="border-b-2 border-line-strong px-4 py-3 font-bold" {...props} />,
  td: (props) => <td className="border-b border-line px-4 py-3" {...props} />,
};

export default function BlogPost() {
  const { slug } = useParams();
  const meta = blogPosts.find((p) => p.slug === slug);
  const PostContent = postComponents[slug];
  useDocumentMeta(meta?.title, meta?.excerpt);

  if (!PostContent) return <NotFound message="That article doesn't exist." />;

  return (
    <div className="wrap min-h-screen pb-20 pt-24 md:pt-32">
      <Link to="/blog" className="mx-auto mb-6 flex min-h-[44px] w-full max-w-[48rem] items-center gap-2 text-sm font-semibold text-muted hover:text-fg">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span className="link-draw">Back to Blog</span>
      </Link>

      <header className="mx-auto mb-10 max-w-[48rem] border-b border-line pb-8 md:mb-14">
        {meta && (
          <p className="eyebrow mb-5 text-dim">
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            <span className="mx-3" aria-hidden="true">·</span>
            {meta.readTime}
          </p>
        )}
        <h1 className="display text-[clamp(1.85rem,4vw,2.9rem)]">{meta?.title}</h1>
        {meta && <ul className="mt-5 flex flex-wrap gap-2">{meta.tags.map((t) => (<li key={t} className="chip">{t}</li>))}</ul>}
      </header>

      <article className="mx-auto max-w-[48rem]">
        <Suspense fallback={
          <div className="flex items-center p-10 text-accent" role="status" aria-label="Loading article">
            <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
          </div>
        }>
          <MDXProvider components={components}>
            <PostContent components={components} />
          </MDXProvider>
        </Suspense>
      </article>
    </div>
  );
}
