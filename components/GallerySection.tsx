import {useState} from 'react';
import {Maximize2} from 'lucide-react';
import {ArchitecturalScene} from '../data/residence';
import {ArchitecturalImage} from './ArchitecturalImage';

interface GallerySectionProps {
  scenes: ArchitecturalScene[];
  onOpenLightbox: (index: number) => void;
  onSyncHeroScene: (index: number) => void;
}

type GalleryFilter = 'All' | 'Exterior' | 'Interior' | 'Sanctuary';

const FILTERS: GalleryFilter[] = ['All', 'Exterior', 'Interior', 'Sanctuary'];

export function GallerySection({
  scenes,
  onOpenLightbox,
  onSyncHeroScene,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');

  const filteredScenes =
    filter === 'All'
      ? scenes
      : scenes.filter((scene) => scene.galleryGroup === filter);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#C9A96E]">
              Visual Monograph · Architectural Plates
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#F4F1EA] [text-wrap:balance]"
            >
              Curated interior & landscape studies.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter architectural gallery"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#101013] border border-white/[0.08] self-start md:self-auto"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E] ${
                    isActive
                      ? 'bg-[#F4F1EA] text-[#08080A]'
                      : 'text-[#9E9A90] hover:text-[#F4F1EA]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredScenes.map((scene, idx) => {
            const globalIndex = scenes.findIndex((s) => s.id === scene.id);
            const isFeaturedTile = filter === 'All' && idx === 0;

            return (
              <article
                key={scene.id}
                className={`group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#101013] ${
                  isFeaturedTile ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ArchitecturalImage
                  src={scene.imageUrl}
                  alt={scene.alt}
                  title={scene.sceneTitle}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90"
                />

                {/* Plate Actions */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-200">
                  <button
                    type="button"
                    onClick={() => {
                      onSyncHeroScene(globalIndex);
                      const heroEl = document.getElementById('home');
                      heroEl?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="px-3 py-1.5 rounded-lg bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Stage in Hero
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(globalIndex)}
                    aria-label={`Open ${scene.sceneTitle} in fullscreen`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/15 text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#C9A96E]" />
                  </button>
                </div>

                {/* Clickable Plate Caption */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(globalIndex)}
                  className="absolute inset-x-0 bottom-0 p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A96E]"
                >
                  <div className="flex items-center gap-2 text-xs text-[#C9A96E]">
                    <span className="font-mono tabular-nums">{scene.indexLabel}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-[#F4F1EA]/80">{scene.category}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-[#9E9A90]">{scene.lighting}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-normal text-[#F4F1EA]">
                    {scene.sceneTitle}
                  </h3>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
