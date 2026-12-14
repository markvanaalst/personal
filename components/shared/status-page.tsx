import Link from 'next/link';
import { IconArrowLeft } from '@tabler/icons-react';
import { contentColumn } from '@/lib/site';

type StatusPageProps = {
  /** Short mono label above the title, e.g. "404" or "Error". */
  label: string;
  title: string;
  message: string;
  /** A back link, rendered in the same style as the article "All writings" link. */
  back?: { href: string; text: string };
  children?: React.ReactNode;
};

export function StatusPage({ label, title, message, back, children }: StatusPageProps) {
  return (
    <main className={contentColumn}>
      <div className="flex min-h-[50vh] flex-col justify-center gap-6 pt-24">
        <p className="font-mono text-[13px] text-muted-foreground uppercase">{label}</p>
        <h1 className="text-[clamp(36px,6vw,56px)] leading-[1.1] font-light tracking-[-0.025em] text-balance">{title}</h1>
        <p className="max-w-[640px] text-xl leading-relaxed text-pretty text-muted-foreground">{message}</p>
        {children}
        {back && (
          <Link
            href={back.href}
            className="inline-flex w-fit items-center gap-2 font-mono text-[13px] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            <IconArrowLeft className="size-3.5" aria-hidden="true" />
            {back.text}
          </Link>
        )}
      </div>
    </main>
  );
}
