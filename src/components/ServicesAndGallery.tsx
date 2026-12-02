import { GALLERY_EXHIBITS, SERVICE_DISCIPLINES } from '../data/portfolioData';

interface ServicesSectionProps {
  activeServiceIndex: number;
  onSelectServiceIndex: (index: number) => void;
}

export function ServicesSection({
  activeServiceIndex,
  onSelectServiceIndex,
}: ServicesSectionProps) {
  const activeService = SERVICE_DISCIPLINES[activeServiceIndex] ?? SERVICE_DISCIPLINES[0];

  return (
    <section
      id="services"
      data-section="services"
      className="relative z-10 min-h-screen flex items-center px-6 py-28 md:px-12"
    >
      <div className="mx-auto w-full max-w-[1360px] grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-8 bg-[#1d1a1b]/85 border border-white/10 p-6 md:p-10">
          <div className="space-y-3">
            <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
              04. Disciplines & Artifacts
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white text-balance">
              Crafted Across Every Surface
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Design disciplines"
            className="divide-y divide-white/10 border-t border-b border-white/10"
          >
            {SERVICE_DISCIPLINES.map((service, idx) => {
              const isSelected = idx === activeServiceIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectServiceIndex(idx)}
                  onMouseEnter={() => onSelectServiceIndex(idx)}
                  className={`w-full flex items-center justify-between gap-4 py-4 px-2 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6DBE45] ${
                    isSelected ? 'text-white' : 'text-white/55 hover:text-white/90'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono-tabular text-xs shrink-0 ${
                        isSelected ? 'text-[#6DBE45]' : 'text-white/35'
                      }`}
                    >
                      {service.indexLabel}
                    </span>
                    <span className="font-display text-xl md:text-2xl font-bold tracking-tight truncate">
                      {service.name}
                    </span>
                  </div>
                  <span className="text-xs text-[#BBDDAA]/80 whitespace-nowrap shrink-0 hidden sm:inline">
                    {isSelected ? 'Focused Specimen' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-xs font-medium tracking-wide text-[#BBDDAA]">
              3D Study · {activeService.artifactTitle}
            </p>
            <p className="text-base leading-relaxed text-white/80">
              {activeService.description}
            </p>
            <p className="text-xs text-white/55">
              {activeService.deliverables.join(' · ')}
            </p>
          </div>
        </div>

        {/* Right column intentionally left open for the 5 floating 3D service artifacts */}
        <div className="lg:col-span-6 min-h-[260px] lg:min-h-[500px] flex items-end justify-end pointer-events-none">
          <div className="border border-white/10 bg-[#1d1a1b]/80 px-4 py-2.5 text-xs text-[#BBDDAA]">
            Active 3D Artifact · {activeService.artifactTitle}
          </div>
        </div>
      </div>
    </section>
  );
}

interface GallerySectionProps {
  activeGalleryIndex: number;
  onSelectGalleryIndex: (index: number) => void;
}

export function GallerySection({
  activeGalleryIndex,
  onSelectGalleryIndex,
}: GallerySectionProps) {
  const activeExhibit = GALLERY_EXHIBITS[activeGalleryIndex] ?? GALLERY_EXHIBITS[0];

  return (
    <section
      id="gallery"
      data-section="gallery"
      className="relative z-10 min-h-screen flex items-center px-6 py-28 md:px-12"
    >
      <div className="mx-auto w-full max-w-[1360px] grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-8 bg-[#1d1a1b]/85 border border-white/10 p-6 md:p-10">
          <div className="space-y-3">
            <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
              05. Experimental 3D Gallery
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white text-balance">
              Material & Optical Studies
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              An ongoing spatial exhibition investigating liquid chrome anisotropy,
              translucent dichroic glass, and kinetic Swiss typography in real-time 3D.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery sculpture specimens"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {GALLERY_EXHIBITS.map((exhibit, idx) => {
              const selected = idx === activeGalleryIndex;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectGalleryIndex(idx)}
                  className={`min-h-[44px] text-left p-4 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6DBE45] ${
                    selected
                      ? 'border-[#6DBE45] bg-[#142B17]/80 text-white'
                      : 'border-white/15 bg-[#231F20]/70 text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs text-[#6DBE45]">
                      {exhibit.indexLabel}
                    </span>
                    <span className="font-display text-lg text-[#BBDDAA]" aria-hidden="true">
                      {exhibit.specimenGlyph}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-bold tracking-tight">
                    {exhibit.title}
                  </p>
                  <p className="mt-1 text-xs text-white/55">{exhibit.medium}</p>
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/10 pt-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#BBDDAA]">
              <span className="font-mono-tabular">{activeExhibit.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeExhibit.materialNote}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{activeExhibit.year}</span>
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              {activeExhibit.statement}
            </p>
          </div>
        </div>

        {/* Right stage open for the live 3D gallery sculpture */}
        <div className="lg:col-span-6 min-h-[260px] lg:min-h-[500px] flex flex-col justify-between items-end pointer-events-none">
          <div className="border border-white/15 bg-[#142B17]/75 px-4 py-2 text-xs font-mono-tabular text-[#BBDDAA]">
            {activeExhibit.indexLabel} · {activeExhibit.title}
          </div>
          <div className="text-right">
            <p className="font-display text-4xl md:text-6xl font-extrabold tracking-tighter text-white/15 select-none">
              {activeExhibit.specimenGlyph}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
