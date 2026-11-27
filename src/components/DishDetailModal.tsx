import React, { useEffect } from 'react';
import { MenuItem } from '../types/restaurant';
import { X, Wine, AlertCircle, Sparkles, Plus, Check } from 'lucide-react';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: (dish: MenuItem) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  onClose,
  isSaved = false,
  onToggleSave,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#201e1b] rounded-2xl overflow-hidden border border-[#45403a] shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#171614]/80 text-[#b9b0a5] hover:text-[#f2ece2] hover:bg-[#171614] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] cursor-pointer"
          aria-label="Close dish details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        {dish.image && (
          <div className="relative aspect-[16/9] w-full bg-[#171614] overflow-hidden">
            <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#201e1b] via-transparent to-transparent" />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#171614]/80 backdrop-blur-md text-xs font-mono font-medium text-[#f28c5c] border border-[#45403a]/60">
              {dish.category.toUpperCase()}
            </div>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 id="dish-modal-title" className="text-2xl sm:text-3xl font-editorial font-medium text-[#f2ece2]">
                {dish.name}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-xs text-[#b9b0a5]">
                {dish.tags.map((tag, i) => (
                  <React.Fragment key={tag}>
                    <span className={tag === 'Kitchen favorite' ? 'text-[#f28c5c] font-medium' : ''}>{tag}</span>
                    {i < dish.tags.length - 1 && <span>·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="text-2xl font-editorial font-bold text-[#f28c5c] shrink-0">
              ${dish.price}
            </div>
          </div>

          <p className="text-base text-[#f2ece2]/90 leading-relaxed mb-6 font-light">
            {dish.description}
          </p>

          {/* Sommelier Pairing Highlight */}
          {dish.pairing && (
            <div className="mb-6 p-4 rounded-xl bg-[#292622]/80 border border-[#45403a]/50 flex items-start gap-3">
              <Wine className="w-5 h-5 text-[#f28c5c] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs uppercase font-sans tracking-wider text-[#f28c5c] font-medium mb-1">
                  Sommelier Pairing Suggestion
                </div>
                <div className="text-sm font-editorial text-[#f2ece2]">{dish.pairing}</div>
                <div className="text-xs text-[#b9b0a5] mt-1">
                  Poured by the glass or paired with our hearth tasting flight.
                </div>
              </div>
            </div>
          )}

          {/* Allergens & Dietary Information */}
          <div className="mb-8 pt-4 border-t border-[#45403a]/40">
            <div className="flex items-center gap-2 text-xs uppercase font-sans tracking-wider text-[#b9b0a5] mb-2">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Allergen Transparency</span>
            </div>
            <p className="text-xs text-[#b9b0a5] leading-relaxed">
              {dish.allergens && dish.allergens.length > 0 ? (
                <>
                  Contains: <span className="text-[#f2ece2] font-medium">{dish.allergens.join(', ')}</span>. Please
                  notify our service team of severe allergies or celiac guidelines.
                </>
              ) : (
                <>No major shellfish, gluten, or tree nut allergens detected in this dish preparation.</>
              )}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-4">
            {onToggleSave ? (
              <button
                onClick={() => onToggleSave(dish)}
                className={`px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  isSaved
                    ? 'bg-[#8bd3a0]/20 text-[#8bd3a0] border border-[#8bd3a0]/40'
                    : 'bg-[#292622] hover:bg-[#322e29] text-[#f2ece2] border border-[#45403a]'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Middle Table Plan</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Middle Table Plan</span>
                  </>
                )}
              </button>
            ) : <div />}

            <button
              onClick={onClose}
              className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
