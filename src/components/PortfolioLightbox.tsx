import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';

interface PortfolioLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function PortfolioLightbox({ project, onClose }: PortfolioLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141213]/95 p-4 md:p-10"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto border border-white/15 bg-[#231F20]">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 md:px-8">
          <div className="flex items-center gap-3 text-xs text-[#BBDDAA]">
            <span className="font-mono-tabular">{project.indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title}`}
            className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium text-white hover:border-[#6DBE45] hover:text-[#BBDDAA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6DBE45]"
          >
            <span>Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-[#142B17]/40 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231F20] via-transparent to-transparent" />
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-7 space-y-4">
            <p className="text-xs tracking-wide text-[#6DBE45]">{project.discipline}</p>
            <h3
              id="lightbox-project-title"
              className="font-display text-2xl md:text-4xl font-bold tracking-tight text-white text-balance"
            >
              {project.title}
            </h3>
            <p className="text-base leading-relaxed text-white/80">{project.summary}</p>
          </div>

          <div className="md:col-span-5 space-y-5 border-t border-white/10 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <div>
              <p className="text-xs text-white/50">Deliverables</p>
              <p className="mt-1.5 text-sm text-white/90">
                {project.deliverables.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50">Material & Palette</p>
              <p className="mt-1.5 text-sm text-[#BBDDAA]">{project.paletteNote}</p>
            </div>
            <div>
              <p className="text-xs text-white/50">Impact</p>
              <p className="mt-1.5 text-sm font-medium text-white">{project.impactMetric}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
