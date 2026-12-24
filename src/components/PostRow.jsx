import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { formatDate } from '../data/posts';

// One article as a card: gradient cover with the post's topics, then date, title, excerpt and a visible link
const PostRow = ({ post }) => (
    <article>
        <Link to={`/blog/${post.slug}`} className="card card-lift group grid overflow-hidden md:grid-cols-12">
            <div aria-hidden="true" className="relative flex min-h-[12rem] flex-wrap content-end gap-2 overflow-hidden bg-gradient-to-br from-accent-strong/35 via-raised to-card p-5 md:col-span-4 md:min-h-full">
                {post.cover && (
                    <>
                        <img src={post.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/20 to-transparent" />
                    </>
                )}
                {post.tags.slice(0, 3).map((t) => (<span key={t} className="chip relative bg-base/70">{t}</span>))}
            </div>
            <div className="flex flex-col p-6 md:col-span-8 md:p-8">
                <p className="eyebrow flex flex-wrap items-center gap-x-3 text-dim">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{post.readTime}</span>
                </p>
                <h3 className="h3 mt-3 text-xl transition-colors duration-200 group-hover:text-accent md:text-2xl">{post.title}</h3>
                <p className="mt-3 text-muted">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
                    Read article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
            </div>
        </Link>
    </article>
);

export default PostRow;
