import type { BlogPostMeta } from "@/types/blog";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

function BlogCard({ post, index }: { post: BlogPostMeta; index: number }) {
  const content = (
    <>
      {post.banner && (
        <div className="aspect-[2/1] overflow-hidden bg-muted">
          <img
            src={post.banner}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2 md:min-h-[50px] md:content-start">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-emerald-100 bg-emerald-50 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700"
            >
              {tag}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/70">
            <Calendar size={13} />
            {post.date}
          </span>
        </div>

        <h3 className="font-display mb-3 text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
          {post.title}
        </h3>

        <p className="mb-6 text-sm font-medium leading-relaxed text-foreground/70 line-clamp-3">
          {post.summary}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-zinc-100 dark:border-border pt-5">
          <span className="text-sm font-bold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
            {post.externalUrl ? "Read on CloudRaft" : "Read Article"}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-border text-foreground transition-colors group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-emerald-800">
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group flex h-full flex-col overflow-hidden focus-within:ring-2 focus-within:ring-primary rounded-2xl border-2 border-zinc-200 dark:border-border bg-card shadow-sm transition-all duration-300 hover:border-zinc-300 dark:hover:border-emerald-400/50 hover:shadow-xl hover:shadow-zinc-900/10"
    >
      {post.externalUrl ? (
        <a href={post.externalUrl} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col">
          {content}
        </a>
      ) : (
        <Link to={`/blog/${post.slug}`} className="flex h-full flex-col">
          {content}
        </Link>
      )}
    </motion.article>
  );
}

export function ArticleList({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <div className="classic-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post} index={index} />
      ))}
    </div>
  );
}
