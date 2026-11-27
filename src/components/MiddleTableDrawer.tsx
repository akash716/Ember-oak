import React, { useState } from 'react';
import { MenuItem } from '../types/restaurant';
import { Utensils, X, Trash2, ArrowRight } from 'lucide-react';

interface MiddleTableDrawerProps {
  savedDishes: MenuItem[];
  onRemoveDish: (dishId: string) => void;
  onClear: () => void;
  onGoToReservation: () => void;
}

export const MiddleTableDrawer: React.FC<MiddleTableDrawerProps> = ({
  savedDishes,
  onRemoveDish,
  onClear,
  onGoToReservation,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (savedDishes.length === 0) return null;

  const total = savedDishes.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <>
      {/* Floating Indicator Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#201e1b] hover:bg-[#292622] text-[#f2ece2] border border-[#f28c5c]/60 shadow-xl shadow-black/60 transition-all duration-200 hover:scale-105 active:scale-95 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
          aria-label={`Open middle table plan with ${savedDishes.length} dishes`}
        >
          <Utensils className="w-4 h-4 text-[#f28c5c]" />
          <span className="text-xs font-medium tracking-wide">
            Middle Table ({savedDishes.length}) · ${total}
          </span>
        </button>
      </div>

      {/* Slide-in Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#201e1b] border-l border-[#45403a] p-6 sm:p-8 flex flex-col justify-between shadow-2xl h-full overflow-y-auto animate-in slide-in-from-right duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#45403a]/50 mb-6">
                <div>
                  <h3 className="text-xl font-editorial font-medium text-[#f2ece2]">
                    Middle Table Plan
                  </h3>
                  <p className="text-xs text-[#b9b0a5] mt-0.5">
                    Your curated shared dishes for tonight
                  </p>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-[#292622] text-[#b9b0a5] hover:text-[#f2ece2] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dish List */}
              <div className="space-y-4 mb-8">
                {savedDishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="p-3.5 rounded-xl bg-[#171614] border border-[#45403a]/40 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-sm font-editorial font-medium text-[#f2ece2]">
                        {dish.name}
                      </h4>
                      <p className="text-[11px] text-[#b9b0a5]">{dish.tags.join(' · ')}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-editorial font-semibold text-[#f28c5c]">
                        ${dish.price}
                      </span>
                      <button
                        onClick={() => onRemoveDish(dish.id)}
                        className="text-[#b9b0a5]/60 hover:text-[#ff9b8c] p-1 transition-colors"
                        title="Remove dish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#45403a]/50">
              <div className="flex justify-between items-center text-sm mb-4">
                <span className="text-[#b9b0a5]">Estimated Food Total:</span>
                <span className="text-xl font-editorial font-bold text-[#f2ece2]">${total}</span>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onGoToReservation();
                  }}
                  className="w-full py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Reserve Table for this Feast</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onClear}
                  className="w-full py-2 text-center text-xs text-[#b9b0a5]/70 hover:text-[#b9b0a5] transition-colors"
                >
                  Clear Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
