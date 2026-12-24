import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import PostRow from './PostRow';
import Reveal from './Reveal';
import { blogPosts } from '../data/posts';

export default function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="section-pad bg-surface">
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading index="06" eyebrow="Writing" id="blog-title" aside="Thoughts on machine learning, data viz, and building AI demos.">
            Latest Articles
          </SectionHeading>
          <Link to="/blog" className="btn btn-ghost btn-sm self-start md:self-auto">
            View all posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6">
          {blogPosts.slice(0, 3).map((post) => (<Reveal key={post.slug}><PostRow post={post} /></Reveal>))}
        </div>
      </div>
    </section>
  );
}
