import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

interface DemoBannerProps {
  demoTitle: string;
}

export function DemoBanner({ demoTitle }: DemoBannerProps) {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#111113] px-4 py-2.5 text-white sm:px-6">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-medium text-white/90 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Agency Website</span>
        </Link>

        <span className="hidden font-mono text-[11px] uppercase tracking-wider text-white/60 md:inline">
          Concept Demonstration · {demoTitle} (Sample Project)
        </span>

        <Link
          to="/#contact"
          className="inline-flex items-center gap-1 rounded-full bg-[#C4552D] px-3.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#A9431F]"
        >
          <span>Want a Website Like This?</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
