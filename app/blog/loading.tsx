import { contentColumn } from '@/lib/site';

export default function BlogLoading() {
  return (
    <div className={contentColumn} aria-busy="true">
      <div className="flex flex-col gap-8 border-b border-border pt-24 pb-10">
        <div className="h-12 w-40 rounded bg-muted animate-pulse" />
        <div className="h-5 w-2/3 rounded bg-muted animate-pulse" />
      </div>
      <div className="flex flex-col gap-6 pt-12">
        <div className="h-48 rounded-[10px] bg-muted animate-pulse" />
        <div className="h-48 rounded-[10px] bg-muted animate-pulse" />
        <div className="h-48 rounded-[10px] bg-muted animate-pulse" />
      </div>
    </div>
  );
}
