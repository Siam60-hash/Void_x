import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MotionConfig, motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PersistentCanvas } from './components/PersistentCanvas';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { PortfolioSection } from './components/PortfolioSection';
import { SectionRail } from './components/SectionRail';
import { GallerySection, ServicesSection } from './components/ServicesAndGallery';
import { ContactSection } from './components/ContactSection';
import type { PortfolioProject } from './data/portfolioData';
import type { SceneExternalState } from './scene/VoidSceneEngine';
import {
  getSectionFromProgress,
  type SectionId,
} from './utils/choreography';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [inspectedProject, setInspectedProject] = useState<PortfolioProject | null>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const sceneStateRef = useRef<SceneExternalState>({
    scrollProgress: 0,
    activeServiceIndex: 0,
    activeGalleryIndex: 0,
    pointerX: 0,
    pointerY: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    sceneStateRef.current.activeServiceIndex = activeServiceIndex;
  }, [activeServiceIndex]);

  useEffect(() => {
    sceneStateRef.current.activeGalleryIndex = activeGalleryIndex;
  }, [activeGalleryIndex]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sceneStateRef.current.reducedMotion = prefersReduced;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });
    lenisRef.current = lenis;

    const updateProgressFromScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      sceneStateRef.current.scrollProgress = p;
      setScrollProgress(p);
      const sec = getSectionFromProgress(p);
      setActiveSection(sec.id);
    };

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateProgressFromScroll();
    });

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // GSAP ScrollTrigger choreography binding across the full document
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          sceneStateRef.current.scrollProgress = p;
          setScrollProgress(p);
          const sec = getSectionFromProgress(p);
          setActiveSection(sec.id);
        },
      });
    }, mainRef);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      sceneStateRef.current.pointerX = nx;
      sceneStateRef.current.pointerY = ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateProgressFromScroll, { passive: true });
    updateProgressFromScroll();

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateProgressFromScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    const targetEl = document.getElementById(id);
    if (!targetEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: 0 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-white">
        {/* Persistent Full-Scroll 3D WebGL Scene */}
        <PersistentCanvas stateRef={sceneStateRef} />

        {/* Subtle atmospheric radial sheen */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_75%_30%,rgba(109,190,69,0.08),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(20,43,23,0.45),transparent_60%)]"
        />

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
        <SectionRail
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          onNavigate={handleNavigate}
        />

        <main
          ref={mainRef}
          data-section={activeSection}
          data-scroll-progress={scrollProgress.toFixed(2)}
          className="relative z-10 overflow-x-clip xl:pr-12"
        >
          {/* 01 — HERO */}
          <section
            id="hero"
            data-section="hero"
            className="min-h-screen flex items-center px-6 pt-24 pb-16 md:px-12"
          >
            <div className="mx-auto w-full max-w-[1360px] grid gap-10 lg:grid-cols-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 space-y-7 bg-[#1d1a1b]/70 p-5 border border-white/10 lg:border-0 lg:bg-transparent lg:p-0"
              >
                <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
                  01. Graphic Design & Spatial Art Direction
                </p>

                <h1 className="font-display text-[clamp(2.15rem,9.5vw,5.5rem)] font-extrabold tracking-tight leading-[0.94] text-white text-balance">
                  WE CREATE
                  <br />
                  BEYOND
                  <br />
                  <span className="text-[#6DBE45]">LIMITS.</span>
                </h1>

                <p className="max-w-lg text-base md:text-lg leading-relaxed text-white/75">
                  VOID_X is an independent visual direction practice crafting tactile
                  brand identities, sculptural typography, and surreal 3D worlds.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate('portfolio')}
                    className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#6DBE45] px-6 py-3 text-xs font-bold tracking-wide text-[#142B17] hover:bg-[#BBDDAA] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Explore Exhibition</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate('about')}
                    className="inline-flex min-h-[44px] items-center border border-white/20 bg-[#1d1a1b]/75 px-6 py-3 text-xs font-semibold tracking-wide text-white hover:border-[#6DBE45] hover:text-[#BBDDAA] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6DBE45]"
                  >
                    Studio Manifesto
                  </button>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/60">
                  <span>Brand Architecture</span>
                  <span aria-hidden="true">·</span>
                  <span>Kinetic 3D Systems</span>
                  <span aria-hidden="true">·</span>
                  <span>Editorial Print</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-[#BBDDAA]">Est. 2021</span>
                </div>
              </motion.div>

              {/* Right column open for floating 3D X-sculpture */}
              <div className="lg:col-span-5 min-h-[260px] lg:min-h-[480px] pointer-events-none" />
            </div>
          </section>

          {/* 02 — ABOUT */}
          <section
            id="about"
            data-section="about"
            className="min-h-screen flex items-center px-6 py-28 md:px-12"
          >
            <div className="mx-auto w-full max-w-[1360px] grid gap-10 lg:grid-cols-12 items-center">
              {/* Left side showcases the separated exploded 3D sculpture components */}
              <div className="lg:col-span-6 min-h-[260px] lg:min-h-[460px] pointer-events-none" />

              <div className="lg:col-span-6 space-y-7 bg-[#1d1a1b]/88 border border-white/10 p-6 md:p-10">
                <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
                  02. About VOID_X
                </p>

                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] text-white text-balance">
                  Precision Geometry Meets Editorial Emotion
                </h2>

                <p className="text-base leading-relaxed text-white/80">
                  We treat graphic design as spatial architecture. Every mark,
                  poster grid, and 3D artifact is engineered from structural first
                  principles—balancing dark obsidian restraint with luminous
                  emerald energy and iridescent clarity.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-6">
                  <div>
                    <p className="font-mono-tabular text-2xl md:text-3xl font-bold text-[#6DBE45]">
                      48+
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Global Brand & Exhibition Systems
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-2xl md:text-3xl font-bold text-[#BBDDAA]">
                      14
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      International Design Laurels
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-2xl md:text-3xl font-bold text-white">
                      05
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Core Visual Disciplines
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 03 — PORTFOLIO */}
          <PortfolioSection
            activeProjectIndex={activeProjectIndex}
            onSelectProjectIndex={setActiveProjectIndex}
            onInspectProject={setInspectedProject}
          />

          {/* 04 — SERVICES */}
          <ServicesSection
            activeServiceIndex={activeServiceIndex}
            onSelectServiceIndex={setActiveServiceIndex}
          />

          {/* 05 — EXPERIMENTAL GALLERY */}
          <GallerySection
            activeGalleryIndex={activeGalleryIndex}
            onSelectGalleryIndex={setActiveGalleryIndex}
          />

          {/* 06 — CONTACT */}
          <ContactSection />
        </main>

        <PortfolioLightbox
          project={inspectedProject}
          onClose={() => setInspectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
