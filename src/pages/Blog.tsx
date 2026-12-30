import { useState } from "react";
import { Search, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ArticleList } from "@/components/blog/ArticleList";
import { getAllPosts } from "@/lib/blog";
import { SEO } from "@/components/SEO";

const posts = getAllPosts();
const tags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();

const Blog = () => {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<string[]>([]);
  const filtered = posts.filter(
    (post) =>
      [post.title, post.summary, ...post.tags].some((text) =>
        text.toLowerCase().includes(query.trim().toLowerCase()),
      ) &&
      (!filters.length || filters.some((tag) => post.tags.includes(tag))),
  );

  function toggleTag(tag: string) {
    setFilters((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  return (
    <Layout>
      <SEO
        title="Blog"
        description="Hands-on guides to Kubernetes, AI, observability, DevOps, and web development by Aman Pandey."
        url="https://amanpandey-portfolio.vercel.app/blog"
      />
      <section className="shell inner-page blog-page">
        <div className="section-line blog-intro">
          <h1>
            Blog<span>.</span>
          </h1>
          <div className="article-search">
            <Search size={19} />
            <input
              type="text"
              aria-label="Search articles"
              placeholder="Search articles…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                <X size={18} />
              </button>
            )}
          </div>
        </div>
        <div className="filters" role="group" aria-label="Filter articles by topic">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={filters.includes(tag)}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
          <span role="status">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </span>
          {(query || filters.length > 0) && (
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                setFilters([]);
              }}
            >
              Clear all <X size={15} />
            </button>
          )}
        </div>
        {filtered.length ? (
          <ArticleList posts={filtered} />
        ) : (
          <div className="py-16 border-t text-center">
            <h2 className="text-xl font-semibold mb-2">No articles found</h2>
            <p className="text-muted-foreground">Try another search or clear your filters.</p>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Blog;
