import { ArrowRight, Megaphone, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export function RebrandingBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.rebranding.showBanner || dismissed) {
    return null;
  }

  return (
    <div className="border-b border-[#27232F] bg-[#121016]/90 px-4 py-2.5 text-xs sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex flex-1 items-center justify-center gap-2 text-center text-[#A1A1AA]">
          <Megaphone className="hidden h-4 w-4 shrink-0 text-[#A855F7] sm:inline" aria-hidden="true" />
          <span>
            <strong className="font-medium text-[#F5F5F5]">Official Rebranding Notice:</strong>{' '}
            We are transitioning to <span className="text-[#C4B5FD]">Thumbcode</span>.
          </span>
          <Link
            to="/rebranding"
            className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] underline-offset-4 hover:text-[#F5F5F5] hover:underline"
          >
            Read announcement
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss rebranding announcement banner"
          className="rounded-lg p-1 text-[#A1A1AA] transition-colors hover:bg-[#27232F] hover:text-[#F5F5F5]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
