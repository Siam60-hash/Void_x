import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolioData';

interface PortfolioSectionProps {
  activeProjectIndex: number;
  onSelectProjectIndex: (index: number) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({
  activeProjectIndex,
  onSelectProjectIndex,
  onInspectProject,
}: PortfolioSectionProps) {
  const featured = PORTFOLIO_PROJECTS[activeProjectIndex] ?? PORTFOLIO_PROJECTS[0];

  return (
    <section
      id="portfolio"
      data-section="portfolio"
      className="relative z-10 min-h-screen px-6 py-28 md:px-12"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-8">
          <div className="space-y-3">
            <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
              03. Selected Exhibitions
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white text-balance">
              Monumental Visual Systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio showcase switcher"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5"
          >
            {PORTFOLIO_PROJECTS.map((item, idx) => {
              const selected = idx === activeProjectIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectProjectIndex(idx)}
                  className={`min-h-[40px] px-3 py-2 font-mono-tabular text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-[#6DBE45] ${
                    selected
                      ? 'border-[#6DBE45] bg-[#142B17] text-[#BBDDAA]'
                      : 'border-white/15 bg-[#1d1a1b]/85 text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {item.indexLabel} · {item.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-bleed primary exhibition stage */}
        <article className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8 relative overflow-hidden border border-white/15 bg-gradient-to-br from-[#142B17] to-[#231F20]">
            <button
              type="button"
              onClick={() => onInspectProject(featured)}
              aria-label={`Inspect ${featured.title} case study`}
              className="group relative block w-full aspect-16/10 lg:h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6DBE45]"
            >
              <img
                src={featured.image}
                alt={featured.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191617] via-[#191617]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#BBDDAA]">
                    <span className="font-mono-tabular">{featured.indexLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{featured.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl md:text-4xl font-bold tracking-tight text-white">
                    {featured.title}
                  </h3>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 border border-[#6DBE45]/60 bg-[#142B17]/90 px-4 py-2 text-xs font-medium text-[#BBDDAA] group-hover:bg-[#6DBE45] group-hover:text-[#142B17] transition-colors whitespace-nowrap shrink-0">
                  <span>Inspect Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between border border-white/10 bg-[#1b1819]/90 p-6 md:p-8">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#6DBE45]">
                {featured.discipline}
              </p>
              <p className="text-base leading-relaxed text-white/85">
                {featured.summary}
              </p>
              <div className="border-t border-white/10 pt-5 space-y-3">
                <p className="text-xs text-white/50">Scope & Artifacts</p>
                <p className="text-sm leading-relaxed text-white/85">
                  {featured.deliverables.join(' · ')}
                </p>
              </div>
              <div className="border-t border-white/10 pt-5 space-y-2">
                <p className="text-xs text-white/50">Outcome</p>
                <p className="text-sm font-medium text-[#BBDDAA]">
                  {featured.impactMetric}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onInspectProject(featured)}
                className="min-h-[44px] w-full border border-[#6DBE45] bg-[#142B17]/80 px-5 py-3 text-xs font-semibold tracking-wide text-white hover:bg-[#6DBE45] hover:text-[#142B17] transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Full Exhibition Plate
              </button>
            </div>
          </div>
        </article>

        {/* Secondary full-width editorial strip */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PORTFOLIO_PROJECTS.filter((_, i) => i !== activeProjectIndex)
            .slice(0, 2)
            .map((proj) => {
              const originalIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === proj.id);
              return (
                <div
                  key={proj.id}
                  className="group relative overflow-hidden border border-white/10 bg-[#1b1819]/85"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProjectIndex(originalIdx)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6DBE45]"
                  >
                    <div className="aspect-16/9 w-full overflow-hidden bg-[#142B17]/40">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-white/55">
                          <span className="font-mono-tabular text-[#6DBE45]">
                            {proj.indexLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{proj.discipline}</span>
                        </div>
                        <h4 className="mt-1 font-display text-lg font-bold text-white group-hover:text-[#BBDDAA] transition-colors">
                          {proj.title}
                        </h4>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/50 group-hover:text-[#6DBE45] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
