import type { BlogPost, BlogPostMeta } from '@/types/blog';

function parseFrontmatter(content: string): { data: Partial<BlogPostMeta>; content: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);
  
  if (!match) {
    return { data: {}, content };
  }
  
  const frontmatterStr = match[1];
  const markdownContent = match[2];
  const data: Partial<BlogPostMeta> & Record<string, string | string[]> = {};
  
  const lines = frontmatterStr.split('\n');
  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    
    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();
    
    if ((value.startsWith('"') && value.endsWith('"')) || 
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    
    if (key === 'tags') {
      try {
        const tags: unknown = JSON.parse(value);
        if (Array.isArray(tags)) data.tags = tags.filter(tag => typeof tag === "string");
      } catch {
        data.tags = [];
      }
    } else {
      data[key] = value;
    }
  }

  return { data, content: markdownContent };
}

const blogFiles = import.meta.glob('/src/content/blog/*.md', { 
  query: '?raw',
  import: 'default',
  eager: true 
});

export function getAllPosts(): BlogPostMeta[] {
  const posts: BlogPostMeta[] = [];

  for (const path in blogFiles) {
    const fileContent = blogFiles[path] as string;
    const { data } = parseFrontmatter(fileContent);
    
    posts.push({
      slug: data.slug || path.split('/').pop()?.replace('.md', '') || '',
      title: data.title || '',
      banner: data.banner || '',
      author: data.author || '',
      authorImage: data.authorImage || '',
      date: data.date || '',
      summary: data.summary || '',
      tags: data.tags || [],
      externalUrl: data.externalUrl || undefined,
    });
  }

  return posts.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });
}

export function getPostBySlug(slug: string): BlogPost | null {
  for (const path in blogFiles) {
    const fileContent = blogFiles[path] as string;
    const { data, content } = parseFrontmatter(fileContent);
    
    const postSlug = data.slug || path.split('/').pop()?.replace('.md', '') || '';
    
    if (postSlug === slug) {
      return {
        slug: postSlug,
        title: data.title || '',
        banner: data.banner || '',
        author: data.author || '',
        authorImage: data.authorImage || '',
        date: data.date || '',
        summary: data.summary || '',
        tags: data.tags || [],
        content: content,
      };
    }
  }

  return null;
}
