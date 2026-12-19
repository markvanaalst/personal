import { StatusPage } from '@/components/shared/status-page';

export default function BlogNotFound() {
  return (
    <StatusPage
      label="404"
      title="Blog content not found"
      message="The post or category you requested could not be found."
      back={{ href: '/blog', text: 'Back to blog' }}
    />
  );
}
