'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { StatusPage } from '@/components/shared/status-page';

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Blog route error', error);
  }, [error]);

  return (
    <StatusPage
      label="Error"
      title="Blog is temporarily unavailable"
      message="We could not load this blog page right now."
      back={{ href: '/', text: 'Back to home' }}
    >
      <Button type="button" variant="outline" onClick={reset} className="w-fit">
        Retry
      </Button>
    </StatusPage>
  );
}
