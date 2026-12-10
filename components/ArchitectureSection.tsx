import {useState} from 'react';
import {
  MATERIAL_PALETTE,
  RESIDENCE_METRICS,
  SPATIAL_CHAPTERS,
} from '../data/residence';

export function ArchitectureSection() {
  const [activeChapter, setActiveChapter] = useState(0);

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-20">
        {/* Full-Width 4-Column Residence Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-[#101013] border border-white/[0.08] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {RESIDENCE_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 sm:p-6 ${idx % 2 === 1 ? 'border-l border-white/[0.08] lg:border-l-0' : ''}`}
            >
              <div className="font-serif text-2xl sm:text-3xl font-normal text-[#F4F1EA] tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs text-[#9E9A90] tracking-[0.02em]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Spatial Narrative & Materiality Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Editorial Chapters */}
          <div className="lg:col-span-7 space-y-8">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-[0.08em] text-[#C9A96E]">
                Spatial Architecture · Caldera Pavilion
              </p>
              <h2
                id="architecture-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] text-[#F4F1EA] [text-wrap:balance]"
              >
                Engineered for horizon, stone mass, and coastal light.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#A5A198]">
                Anchored directly into a basalt promontory above the Pacific, the
                residence replaces ornamental framing with long-span structural
                clarity and zero-threshold glass walls.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SPATIAL_CHAPTERS.map((chapter, idx) => {
                const isSelected = activeChapter === idx;
                return (
                  <button
                    key={chapter.number}
                    type="button"
                    onClick={() => setActiveChapter(idx)}
                    aria-expanded={isSelected}
                    className="w-full text-left py-5 sm:py-6 transition-colors duration-200 group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors ${
                            isSelected ? 'text-[#C9A96E]' : 'text-[#9E9A90]'
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <h3
                          className={`font-serif text-xl sm:text-2xl font-normal transition-colors ${
                            isSelected
                              ? 'text-[#F4F1EA]'
                              : 'text-[#F4F1EA]/75 group-hover:text-[#F4F1EA]'
                          }`}
                        >
                          {chapter.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`text-xs font-mono transition-colors ${
                          isSelected ? 'text-[#C9A96E]' : 'text-[#9E9A90]'
                        }`}
                      >
                        {isSelected ? '−' : '+'}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pl-9 sm:pl-10 space-y-2.5 pr-4">
                        <p className="text-sm leading-relaxed text-[#A5A198]">
                          {chapter.summary}
                        </p>
                        <p className="text-xs font-mono text-[#C9A96E]/90">
                          {chapter.specification}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Material Palette */}
          <div className="lg:col-span-5 rounded-2xl bg-[#101013] border border-white/[0.08] p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#F4F1EA]">
                  Material Specification
                </h3>
                <p className="text-xs text-[#9E9A90] mt-1">
                  Primary structural and tactile finishes
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#C9A96E]">
                04 Materials
              </span>
            </div>

            <div className="space-y-4">
              {MATERIAL_PALETTE.map((material) => (
                <div
                  key={material.name}
                  className="flex items-start gap-4 pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                >
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-xl border border-white/15 shrink-0"
                    style={{background: material.swatchStyle}}
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-[#F4F1EA]">
                      <span>{material.name}</span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="text-xs font-normal text-[#9E9A90]">
                        {material.origin}
                      </span>
                    </div>
                    <p className="text-xs text-[#A5A198] leading-relaxed">
                      {material.finish} — {material.application}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
