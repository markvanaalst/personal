import { contentColumn } from '@/lib/site';

export default function BlogPostLoading() {
  return (
    <div className={contentColumn} aria-busy="true">
      <div className="flex flex-col gap-6 border-b border-border pt-24 pb-12">
        <div className="h-4 w-32 rounded bg-muted animate-pulse" />
        <div className="h-14 w-3/4 rounded bg-muted animate-pulse" />
        <div className="h-6 w-2/3 rounded bg-muted animate-pulse" />
      </div>
      <div className="max-w-[680px] space-y-3 pt-8">
        <div className="h-4 rounded bg-muted animate-pulse" />
        <div className="h-4 rounded bg-muted animate-pulse" />
        <div className="h-4 rounded bg-muted animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
