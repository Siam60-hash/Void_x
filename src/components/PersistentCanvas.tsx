import { useEffect, useRef } from 'react';
import { VoidSceneEngine, type SceneExternalState } from '../scene/VoidSceneEngine';

interface PersistentCanvasProps {
  stateRef: { current: SceneExternalState };
}

export function PersistentCanvas({ stateRef }: PersistentCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let engine: VoidSceneEngine | null = null;
    try {
      engine = new VoidSceneEngine(el, stateRef);
    } catch {
      // Fallback handled gracefully by atmospheric CSS backdrop
    }

    return () => {
      engine?.dispose();
    };
  }, [stateRef]);

  return (
    <div
      ref={mountRef}
      data-testid="voidx-webgl-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
