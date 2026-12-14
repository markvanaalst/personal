import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { blogCategories } from '@/lib/blog';
import type { BlogPost } from '@/lib/types';

interface BlogListProps {
  posts: BlogPost[];
}

const categoryNames = new Map(blogCategories.map((category) => [category.slug, category.name]));

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return <p className="py-12 text-center text-muted-foreground">No blog posts found.</p>;
  }

  return (
    <ul className="flex flex-col gap-6">
      {posts.map((post) => (
        <li key={post.slug}>
          {/* The title link stretches over the card; category links sit above it so they stay clickable. */}
          <article className="group relative flex flex-col gap-4 rounded-[10px] border border-border p-6 transition-[border-color,box-shadow] duration-400 focus-within:border-ring hover:border-ring hover:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.15)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground uppercase">
              <span>
                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
              <span>{post.readTime}</span>
            </div>

            <h2 className="text-xl leading-[1.35] font-medium text-balance">
              <Link
                href={`/blog/${post.slug}`}
                className="rounded-[10px] outline-none after:absolute after:inset-0 after:rounded-[10px] focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
              >
                {post.title}
              </Link>
            </h2>

            <p className="leading-relaxed text-pretty text-muted-foreground">{post.excerpt}</p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <ul className="relative z-10 flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="Categories">
                {post.categories.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/blog/category/${category}`}
                      className="text-link underline-offset-4 hover:underline"
                    >
                      {categoryNames.get(category) ?? category}
                    </Link>
                  </li>
                ))}
              </ul>

              <span
                aria-hidden="true"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
              >
                Read more
                <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
