import PostRow from '../components/PostRow';
import { blogPosts } from '../data/posts';
import useDocumentMeta from '../hooks/useDocumentMeta';

function BlogList() {
  useDocumentMeta('Blog', 'Articles on machine learning, interactive model visualizations and building AI demos.');

  return (
    <div className="wrap min-h-screen pb-20 pt-28 md:pt-36">
      <header className="mb-10 md:mb-14">
        <p className="eyebrow mb-4 flex items-center gap-3 text-accent">
          <span className="h-px w-8 bg-accent/50" aria-hidden="true" /><span className="text-muted">Writing</span>
        </p>
        <h1 className="display text-[clamp(2.25rem,5vw,3.5rem)]">Blog</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Articles on machine learning, interactive model visualizations, and building AI demos.
        </p>
      </header>

      {blogPosts.length > 0 ? (
        <div className="grid gap-6">
          {blogPosts.map((post) => (<PostRow key={post.slug} post={post} showTags />))}
        </div>
      ) : (
        <div className="card p-10">
          <h2 className="h3 text-2xl">No articles yet</h2>
          <p className="mt-3 text-muted">I'm currently working on some exciting content. Stay tuned!</p>
        </div>
      )}
    </div>
  );
}

export default BlogList;
