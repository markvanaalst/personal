import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconArrowLeft } from '@tabler/icons-react';
import { contentColumn } from '@/lib/site';
import { blogCategories, getBlogPostsByCategory } from '@/lib/blog';
import { BlogList } from '@/components/blog/blog-list';
import { BlogCategoryList } from '@/components/blog/blog-category-list';
import { pageMetadata } from '@/lib/metadata';
import { JsonLd, breadcrumbSchema } from '@/lib/structured-data';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Unknown categories get a real 404 instead of a streamed not-found page with status 200.
export const dynamicParams = false;

export async function generateStaticParams() {
  return blogCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = blogCategories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: 'Category Not Found',
      robots: { index: false },
    };
  }

  return pageMetadata({
    title: `${category.name} articles`,
    description: category.description
      ? `${category.description}: articles by Mark van Aalst.`
      : `Articles by Mark van Aalst about ${category.name}.`,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = blogCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const posts = await getBlogPostsByCategory(slug);

  return (
    <main className={contentColumn}>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: category.name, path: `/blog/category/${category.slug}` },
        ])}
      />

      <header className="flex flex-col gap-6 border-b border-border pt-24 pb-10">
        <Link
          href="/blog"
          className="inline-flex w-fit items-center gap-2 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-3.5" aria-hidden="true" />
          ALL WRITINGS
        </Link>
        <h1 className="text-[clamp(36px,6vw,56px)] leading-[1.1] font-light tracking-[-0.025em] text-balance">
          {category.name}
        </h1>
        {category.description && (
          <p className="max-w-[640px] text-xl leading-relaxed text-pretty text-muted-foreground">{category.description}</p>
        )}
        <p className="font-mono text-xs text-muted-foreground uppercase">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
        <BlogCategoryList activeSlug={category.slug} className="pt-2" />
      </header>

      <div className="pt-12">
        <BlogList posts={posts} />
      </div>
    </main>
  );
}