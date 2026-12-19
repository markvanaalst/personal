import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { getBlogCategoriesWithPostCount } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { contentColumn } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Blog Categories',
  description: 'Browse Mark van Aalst\'s blog posts by category: Sitecore, SXA, Content Hub, ASP.NET and more.',
  path: '/blog/category',
});

export default async function CategoriesPage() {
  const categoriesWithCount = await getBlogCategoriesWithPostCount();

  return (
    <main className={contentColumn}>
      <header className="flex flex-col gap-6 border-b border-border pt-24 pb-10">
        <h1 className="text-[clamp(36px,6vw,56px)] leading-[1.1] font-light tracking-[-0.025em]">Blog Categories</h1>
        <p className="max-w-[640px] text-xl leading-relaxed text-pretty text-muted-foreground">
          Explore blog posts organized by category.
        </p>
      </header>

      <ul className="divide-y divide-border">
        {categoriesWithCount.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/blog/category/${category.slug}`}
              className="group flex items-center gap-6 py-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h2 className="text-xl leading-[1.35] font-medium transition-colors group-hover:text-link">
                  {category.name}
                </h2>
                {category.description && <p className="text-pretty text-muted-foreground">{category.description}</p>}
              </div>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground uppercase">
                {category.postCount} {category.postCount === 1 ? 'post' : 'posts'}
              </span>
              <IconArrowRight
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
