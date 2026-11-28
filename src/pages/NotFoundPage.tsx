import { ArrowLeft } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Thumbcode',
    description: 'The requested page could not be found on Thumbcode.',
    path: '/404',
  });

  return (
    <Layout>
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
        <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-1 font-mono text-xs font-medium text-[#C4B5FD]">
          ERROR 404
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-lg text-base text-[#A1A1AA]">
          The page you are looking for might have been moved, renamed, or does not exist.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </section>
    </Layout>
  );
}
