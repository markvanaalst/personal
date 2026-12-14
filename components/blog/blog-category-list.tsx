import Link from 'next/link';
import { getBlogCategoriesWithPostCount } from '@/lib/blog';
import { cn } from '@/lib/utils';

interface BlogCategoryListProps {
  /** Slug of the category being viewed; omit on the all-posts page. */
  activeSlug?: string;
  className?: string;
}

export async function BlogCategoryList({ activeSlug, className }: BlogCategoryListProps) {
  const categories = (await getBlogCategoriesWithPostCount()).filter((category) => category.postCount > 0);

  if (categories.length === 0) return null;

  const links = [
    { href: '/blog', name: 'All', count: undefined, active: !activeSlug },
    ...categories.map((category) => ({
      href: `/blog/category/${category.slug}`,
      name: category.name,
      count: category.postCount,
      active: category.slug === activeSlug,
    })),
  ];

  return (
    <nav aria-label="Categories" className={className}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={link.active ? 'page' : undefined}
              className={cn(
                'inline-flex items-baseline gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline',
                link.active ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {link.name}
              {link.count !== undefined && (
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{link.count}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
