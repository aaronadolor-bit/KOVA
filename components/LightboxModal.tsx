import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {ArchitecturalScene} from '../data/residence';
import {ArchitecturalImage} from './ArchitecturalImage';

interface LightboxModalProps {
  scenes: ArchitecturalScene[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  scenes,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + scenes.length) % scenes.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % scenes.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onChangeIndex, onClose, scenes.length]);

  if (activeIndex === null) return null;
  const scene = scenes[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${scene.sceneTitle} architectural plate`}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-[1440px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#9E9A90]">
          <span className="text-[#C9A96E]">{scene.indexLabel}</span>
          <span aria-hidden="true">/</span>
          <span>0{scenes.length}</span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span className="font-sans text-[#F4F1EA]">{scene.projectName}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen gallery"
          className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#16161B] hover:bg-white/10 border border-white/15 text-[#F4F1EA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Plate */}
      <div
        className="relative flex-1 min-h-0 my-4 max-w-[1320px] w-full mx-auto flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((activeIndex - 1 + scenes.length) % scenes.length)
          }
          aria-label="Previous plate"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/60 hover:bg-black/85 border border-white/15 text-[#F4F1EA] mr-4 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative w-full h-full max-h-[72vh] rounded-2xl overflow-hidden border border-white/10 bg-[#101013] flex items-center justify-center">
          <ArchitecturalImage
            src={scene.imageUrl}
            alt={scene.alt}
            title={scene.sceneTitle}
            className="w-full h-full object-contain bg-[#08080A]"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % scenes.length)}
          aria-label="Next plate"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/60 hover:bg-black/85 border border-white/15 text-[#F4F1EA] ml-4 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Footer Plate Details */}
      <div
        className="max-w-[1320px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[#C9A96E]">
            <span>{scene.category}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-[#9E9A90]">{scene.cameraSpecs}</span>
          </div>
          <h3 className="font-serif text-2xl text-[#F4F1EA]">{scene.sceneTitle}</h3>
          <p className="text-xs sm:text-sm text-[#A5A198]">{scene.description}</p>
        </div>

        <div className="flex items-center gap-2">
          {scenes.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`Select plate ${item.indexLabel}`}
              className={`w-12 h-9 rounded-md overflow-hidden border transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#C9A96E] opacity-100'
                  : 'border-white/15 opacity-50 hover:opacity-90'
              }`}
            >
              <ArchitecturalImage
                src={item.imageUrl}
                alt={item.sceneTitle}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
