import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ArticleList } from "@/components/blog/ArticleList";
import { getAllPosts } from "@/lib/blog";

export function LatestBlogSection() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section id="latest-blog" className="shell portfolio-section">
      <div className="section-line">
        <h2>
          Latest writing<span>.</span>
        </h2>
        <Link to="/blog" className="text-link">
          All posts <ArrowRight size={17} />
        </Link>
      </div>
      <ArticleList posts={posts} />
    </section>
  );
}
