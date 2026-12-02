import { SECTIONS, type SectionId } from '../utils/choreography';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const navItems = SECTIONS.filter((s) => s.id !== 'hero');

  return (
    <header className="fixed top-0 left-0 right-0 z-30 border-b border-white/10 bg-[#1d1a1b]/90">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 md:px-12">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6DBE45]"
        >
          VOID_X
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6DBE45] ${
                  isActive
                    ? 'text-[#BBDDAA] border-[#6DBE45]'
                    : 'text-white/75 border-transparent hover:text-white hover:border-white/30'
                }`}
              >
                {item.title}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[40px] px-5 py-2 text-xs font-semibold tracking-wide text-[#142B17] bg-[#6DBE45] hover:bg-[#BBDDAA] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start Project
          </button>
        </div>
      </div>
    </header>
  );
}
