import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import {ArchitecturalScene} from '../data/residence';
import {ArchitecturalImage} from './ArchitecturalImage';

interface HeroShowcaseProps {
  scenes: ArchitecturalScene[];
  activeIndex: number;
  onSelectScene: (index: number) => void;
  onOpenLightbox: (index: number) => void;
  onExploreArchitecture: () => void;
}

const SCENE_DURATION_MS = 7000;

export function HeroShowcase({
  scenes,
  activeIndex,
  onSelectScene,
  onOpenLightbox,
  onExploreArchitecture,
}: HeroShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [parallax, setParallax] = useState({x: 0, y: 0});
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const lastTickRef = useRef<number>(Date.now());
  const elapsedRef = useRef<number>(0);

  const activeScene = scenes[activeIndex];

  const goPrev = useCallback(() => {
    elapsedRef.current = 0;
    lastTickRef.current = Date.now();
    setProgress(0);
    onSelectScene((activeIndex - 1 + scenes.length) % scenes.length);
  }, [activeIndex, onSelectScene, scenes.length]);

  const goNext = useCallback(() => {
    elapsedRef.current = 0;
    lastTickRef.current = Date.now();
    setProgress(0);
    onSelectScene((activeIndex + 1) % scenes.length);
  }, [activeIndex, onSelectScene, scenes.length]);

  const handleSelectThumbnail = (idx: number) => {
    elapsedRef.current = 0;
    lastTickRef.current = Date.now();
    setProgress(0);
    onSelectScene(idx);
  };

  useEffect(() => {
    elapsedRef.current = 0;
    lastTickRef.current = Date.now();
    setProgress(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isPlaying) return;

    lastTickRef.current = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      elapsedRef.current += delta;
      if (elapsedRef.current >= SCENE_DURATION_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        onSelectScene((activeIndex + 1) % scenes.length);
      } else {
        setProgress((elapsedRef.current / SCENE_DURATION_MS) * 100);
      }
    }, 50);

    return () => window.clearInterval(interval);
  }, [isPlaying, activeIndex, onSelectScene, scenes.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!viewportRef.current || e.pointerType === 'touch') return;
    const rect = viewportRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Number((-relX * 14).toFixed(2)),
      y: Number((-relY * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setParallax({x: 0, y: 0});
  };

  return (
    <section
      id="home"
      aria-label="Architectural Hero Presentation"
      className="w-full pt-4 pb-8 sm:pt-5 sm:pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* LEFT 75% ARCHITECTURAL VISUAL PRESENTATION */}
          <div
            ref={viewportRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-9 relative rounded-2xl overflow-hidden border border-white/[0.09] bg-[#101013] min-h-[360px] sm:min-h-[480px] lg:h-[min(77vh,700px)] group"
          >
            {/* Crossfading Architectural Scene Layers */}
            <div className="absolute inset-0 overflow-hidden">
              {scenes.map((scene, idx) => {
                const isActive = idx === activeIndex;
                const zoomClass =
                  idx % 2 === 0 ? 'animate-ken-burns-in' : 'animate-ken-burns-out';

                return (
                  <div
                    key={scene.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <div
                      className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
                      style={{
                        transform: isActive
                          ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.035)`
                          : 'scale(1.035)',
                      }}
                    >
                      <div
                        key={isActive ? `active-${scene.id}` : `idle-${scene.id}`}
                        className={`w-full h-full ${
                          isActive ? zoomClass : ''
                        } ${!isPlaying ? 'animation-paused' : ''}`}
                      >
                        <ArchitecturalImage
                          src={scene.imageUrl}
                          alt={scene.alt}
                          title={scene.sceneTitle}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover select-none"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Measured Contrast Scrim for Legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/15 to-black/25"
            />

            {/* Top Overlay Controls */}
            <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums tracking-[0.08em] text-[#F4F1EA]/90 drop-shadow-sm">
                <span>{activeScene.indexLabel}</span>
                <span className="text-white/40" aria-hidden="true">
                  /
                </span>
                <span className="text-white/60">0{scenes.length}</span>
                <span className="text-white/30 hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline font-sans tracking-normal text-white/75">
                  Big Sur Coastline, California
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(activeIndex)}
                aria-label={`Inspect ${activeScene.sceneTitle} in fullscreen`}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/15 text-xs font-medium text-[#F4F1EA] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span className="hidden sm:inline">Expand Plate</span>
              </button>
            </div>

            {/* Bottom Architectural Caption */}
            <div className="absolute bottom-5 left-4 right-4 sm:bottom-7 sm:left-7 sm:right-7 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-[#C9A96E] mb-1.5">
                  <span>{activeScene.projectName}</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="text-[#F4F1EA]/80">{activeScene.category}</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-normal tracking-tight leading-[1.1] text-[#F4F1EA] [text-wrap:balance]">
                  {activeScene.sceneTitle}
                </h1>
              </div>

              <div className="hidden md:block text-right text-xs font-mono tabular-nums text-[#F4F1EA]/70 shrink-0">
                <div>{activeScene.lighting}</div>
                <div className="text-[#9E9A90] mt-0.5">{activeScene.cameraSpecs}</div>
              </div>
            </div>

            {/* Cinematic Progress Bar */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 z-30 h-[2px] bg-white/10"
            >
              <div
                className="h-full bg-[#C9A96E] transition-[width] duration-75 ease-linear"
                style={{width: `${progress}%`}}
              />
            </div>
          </div>

          {/* RIGHT 25% COMPACT INFORMATION & SCENE PANEL */}
          <aside
            aria-label="Project details and scene controls"
            className="lg:col-span-3 rounded-2xl bg-[#101013] border border-white/[0.09] p-5 xl:p-6 flex flex-col justify-between gap-5 lg:h-[min(77vh,700px)]"
          >
            {/* Top: Project Identity & Description */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[#9E9A90]">
                <span className="truncate">{activeScene.category}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#C9A96E] shrink-0">
                  {activeScene.indexLabel} / 0{scenes.length}
                </span>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#9E9A90] mb-1">
                  {activeScene.projectName}
                </p>
                <h2 className="font-serif text-2xl xl:text-[26px] font-normal leading-tight text-[#F4F1EA] [text-wrap:balance]">
                  {activeScene.sceneTitle}
                </h2>
              </div>

              <p className="text-[13.5px] leading-relaxed text-[#A5A198]">
                {activeScene.description}
              </p>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#9E9A90]">Spatial Program</span>
                <span className="font-mono tabular-nums text-[#F4F1EA]">
                  {activeScene.dimensions}
                </span>
              </div>
            </div>

            {/* Middle: Scene Preview Thumbnails */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#9E9A90]">
                <span>Architectural Scenes</span>
                <span className="font-mono tabular-nums">{scenes.length} Views</span>
              </div>

              <div
                className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2"
                role="group"
                aria-label="Select architectural scene"
              >
                {scenes.map((scene, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => handleSelectThumbnail(idx)}
                      aria-pressed={isSelected}
                      aria-label={`View ${scene.sceneTitle}`}
                      title={scene.sceneTitle}
                      className={`group relative aspect-[4/3] rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                        isSelected
                          ? 'border-[#C9A96E] ring-1 ring-[#C9A96E]/40'
                          : 'border-white/10 hover:border-white/35 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ArchitecturalImage
                        src={scene.imageUrl}
                        alt={scene.sceneTitle}
                        title={scene.indexLabel}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute bottom-1 right-1.5 text-[10px] font-mono tabular-nums leading-none px-1 py-0.5 rounded bg-black/65 ${
                          isSelected ? 'text-[#C9A96E]' : 'text-white/80'
                        }`}
                      >
                        {scene.indexLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom: Playback Controls & Primary Action */}
            <div className="pt-3 border-t border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous architectural scene"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16161B] hover:bg-white/[0.08] border border-white/10 text-[#F4F1EA] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause scene sequence' : 'Play scene sequence'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16161B] hover:bg-white/[0.08] border border-white/10 text-[#C9A96E] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next architectural scene"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16161B] hover:bg-white/[0.08] border border-white/10 text-[#F4F1EA] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-xs text-[#9E9A90] font-mono tabular-nums">
                  {isPlaying ? 'Auto Sequence' : 'Paused'}
                </span>
              </div>

              <button
                type="button"
                onClick={onExploreArchitecture}
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F4F1EA] hover:bg-[#C9A96E] text-[#08080A] text-xs font-medium tracking-[0.03em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
