import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  altPrefix = 'Photo',
}) {
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !images[activeIndex]) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-50 bg-forest-dark/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 inline-flex items-center justify-center border border-ivory/25 text-ivory hover:border-bronze hover:text-bronze transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="absolute left-3 sm:left-6 w-11 h-11 inline-flex items-center justify-center border border-ivory/25 bg-forest-dark/70 text-ivory hover:border-bronze hover:text-bronze transition-colors"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      <div
        className="max-w-5xl max-h-[84vh] flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[activeIndex]}
          alt={`${altPrefix} ${activeIndex + 1}`}
          className="max-h-[76vh] w-auto max-w-full object-contain border border-ivory/15"
        />
        <p className="text-xs tracking-[0.16em] uppercase text-sand/85">
          {activeIndex + 1} / {images.length}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="absolute right-3 sm:right-6 w-11 h-11 inline-flex items-center justify-center border border-ivory/25 bg-forest-dark/70 text-ivory hover:border-bronze hover:text-bronze transition-colors"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
}
