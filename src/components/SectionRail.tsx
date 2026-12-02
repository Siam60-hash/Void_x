import { SECTIONS, type SectionId } from '../utils/choreography';

interface SectionRailProps {
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (id: SectionId) => void;
}

export function SectionRail({
  activeSection,
  scrollProgress,
  onNavigate,
}: SectionRailProps) {
  return (
    <aside
      aria-label="Exhibition chapter progress"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col items-end gap-3"
    >
      <div className="font-mono-tabular text-[11px] tracking-wider text-[#BBDDAA]/80">
        {Math.round(scrollProgress * 100)}%
      </div>
      <div className="flex flex-col items-end gap-2">
        {SECTIONS.map((sec) => {
          const isCurrent = sec.id === activeSection;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate(sec.id)}
              aria-label={`Jump to ${sec.numberLabel} ${sec.title}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`group flex items-center gap-2.5 py-1 text-right transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6DBE45] ${
                isCurrent ? 'text-[#6DBE45]' : 'text-white/40 hover:text-white/85'
              }`}
            >
              <span className="font-mono-tabular text-[11px] tracking-wide">
                {sec.numberLabel}
              </span>
              <span
                className={`block h-[2px] transition-all duration-200 ${
                  isCurrent
                    ? 'w-7 bg-[#6DBE45]'
                    : 'w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
