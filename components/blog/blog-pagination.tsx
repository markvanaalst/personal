import Link from 'next/link';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  className?: string;
}

const itemClass = 'inline-flex items-center gap-2 text-sm';

export function Pagination({ currentPage, totalPages, baseUrl, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const prevHref = currentPage <= 2 ? baseUrl : `${baseUrl}?page=${currentPage - 1}`;
  const nextHref = `${baseUrl}?page=${currentPage + 1}`;

  return (
    <nav aria-label="Pagination" className={cn('mt-12 flex items-center justify-between gap-4', className)}>
      {currentPage > 1 ? (
        <Link
          href={prevHref}
          rel="prev"
          className={cn(itemClass, 'group text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline')}
        >
          <IconArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          Previous
        </Link>
      ) : (
        <span className={cn(itemClass, 'text-muted-foreground/50')} aria-disabled="true">
          <IconArrowLeft className="size-4" aria-hidden="true" />
          Previous
        </span>
      )}

      <span className="font-mono text-xs tabular-nums text-muted-foreground uppercase">
        Page {currentPage} of {totalPages}
      </span>

      {currentPage < totalPages ? (
        <Link
          href={nextHref}
          rel="next"
          className={cn(itemClass, 'group text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline')}
        >
          Next
          <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(itemClass, 'text-muted-foreground/50')} aria-disabled="true">
          Next
          <IconArrowRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
