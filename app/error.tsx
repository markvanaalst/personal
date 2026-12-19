'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { StatusPage } from '@/components/shared/status-page';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled application error', error);
  }, [error]);

  return (
    <StatusPage label="Error" title="Something went wrong" message="An unexpected error occurred. Try again to recover.">
      <Button type="button" variant="outline" onClick={reset} className="w-fit">
        Try again
      </Button>
    </StatusPage>
  );
}
