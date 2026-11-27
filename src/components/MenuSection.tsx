import React, { useState } from 'react';
import { FULL_MENU } from '../data/restaurantData';
import { MenuItem } from '../types/restaurant';
import { Sparkles, Wine, Info, Utensils, Check, Plus } from 'lucide-react';

interface MenuSectionProps {
  onSelectDish: (dish: MenuItem) => void;
  savedDishIds: string[];
  onToggleSaveDish: (dish: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectDish,
  savedDishIds,
  onToggleSaveDish,
}) => {
  const [activeTab, setActiveTab] = useState<'starters' | 'mains' | 'desserts' | 'drinks'>('starters');
  const [filterDiet, setFilterDiet] = useState<string>('all');

  const categories = [
    {
      id: 'starters',
      label: 'Starters',
      subtitle: 'A first bite, a shared plate, or a little of both.',
    },
    {
      id: 'mains',
      label: 'Mains',
      subtitle: 'From the fire, the garden, and the pasta room.',
    },
    {
      id: 'desserts',
      label: 'Desserts',
      subtitle: 'A sweet ending, best enjoyed slowly.',
    },
    {
      id: 'drinks',
      label: 'Drinks',
      subtitle: 'Low-intervention wines, bright aperitivi, and no-proof favorites.',
    },
  ] as const;

  const activeCategoryMeta = categories.find((c) => c.id === activeTab)!;

  const displayedItems = FULL_MENU.filter((item) => {
    if (item.category !== activeTab) return false;
    if (filterDiet === 'vegetarian') return item.tags.includes('Vegetarian');
    if (filterDiet === 'favorite') return item.tags.includes('Kitchen favorite');
    return true;
  });

  return (
    <section id="menu" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              Made for the Middle of the Table
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-editorial font-normal text-[#f2ece2] tracking-tight mb-4">
            The menu
          </h2>

          <p className="text-sm text-[#b9b0a5] font-light leading-relaxed">
            A sample seasonal menu. Ingredients and prices are illustrative and may change with the market.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 pb-4 border-b border-[#45403a]/40">
          {/* Category Tabs */}
          <div
            className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-xl bg-[#201e1b] border border-[#45403a]/40 overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((cat) => {
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`tabpanel-${cat.id}`}
                  className={`px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-medium tracking-wide rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#292622] text-[#f28c5c] shadow-sm font-semibold'
                      : 'text-[#b9b0a5] hover:text-[#f2ece2]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Quick Dietary Filter */}
          <div className="flex items-center gap-2 text-xs text-[#b9b0a5]">
            <span className="text-[11px] uppercase tracking-wider text-[#b9b0a5]/60">Filter:</span>
            <button
              onClick={() => setFilterDiet('all')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                filterDiet === 'all' ? 'text-[#f2ece2] font-semibold underline decoration-[#f28c5c]' : 'hover:text-[#f2ece2]'
              }`}
            >
              All
            </button>
            <span>·</span>
            <button
              onClick={() => setFilterDiet('vegetarian')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                filterDiet === 'vegetarian' ? 'text-[#f2ece2] font-semibold underline decoration-[#f28c5c]' : 'hover:text-[#f2ece2]'
              }`}
            >
              Vegetarian
            </button>
            <span>·</span>
            <button
              onClick={() => setFilterDiet('favorite')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                filterDiet === 'favorite' ? 'text-[#f2ece2] font-semibold underline decoration-[#f28c5c]' : 'hover:text-[#f2ece2]'
              }`}
            >
              Favorites
            </button>
          </div>
        </div>

        {/* Category Description Banner */}
        <div className="mb-10 text-center sm:text-left">
          <p className="text-base sm:text-lg font-editorial italic text-[#ffad82]">
            {activeCategoryMeta.subtitle}
          </p>
        </div>

        {/* Tabpanel Grid: Two column editorial layout */}
        <div
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={activeTab}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10"
        >
          {displayedItems.map((item) => {
            const isSaved = savedDishIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between pb-6 border-b border-[#292622] hover:border-[#45403a] transition-all"
              >
                <div>
                  {/* Top Line: Name and Price with Leader Dots */}
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <button
                      onClick={() => onSelectDish(item)}
                      className="text-left text-lg font-editorial font-medium text-[#f2ece2] group-hover:text-[#ffad82] transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <span>{item.name}</span>
                      <Info className="w-3.5 h-3.5 text-[#b9b0a5]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>

                    <div className="grow border-b border-dotted border-[#45403a]/60 mx-2 mb-1" />

                    <span className="font-editorial text-base font-semibold text-[#f2ece2] shrink-0">
                      ${item.price}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#b9b0a5] font-light leading-relaxed mb-3">
                    {item.description}
                  </p>
                </div>

                {/* Tags and Quick Add button */}
                <div className="flex items-center justify-between text-xs text-[#b9b0a5]">
                  <div className="flex items-center gap-2">
                    {item.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span className={tag === 'Kitchen favorite' ? 'text-[#f28c5c] font-medium' : ''}>
                          {tag}
                        </span>
                        {idx < item.tags.length - 1 && <span>·</span>}
                      </React.Fragment>
                    ))}
                    {item.pairing && (
                      <>
                        <span>·</span>
                        <span className="text-[#b9b0a5]/80 italic">Pair: {item.pairing}</span>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => onToggleSaveDish(item)}
                    className={`p-1.5 rounded transition-colors text-xs flex items-center gap-1 cursor-pointer ${
                      isSaved
                        ? 'text-[#8bd3a0] bg-[#8bd3a0]/10'
                        : 'text-[#b9b0a5]/60 hover:text-[#f28c5c]'
                    }`}
                    title={isSaved ? 'Remove from Table Plan' : 'Add to Table Plan'}
                    aria-label={`${isSaved ? 'Remove' : 'Add'} ${item.name} to Middle Table Plan`}
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline text-[11px]">{isSaved ? 'Planned' : 'Plan'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Allergy & Dietary Note Banner */}
        <div className="mt-16 p-6 rounded-xl bg-[#201e1b] border border-[#45403a]/40 text-center text-xs text-[#b9b0a5]">
          <p>
            Please tell us about allergies or dietary needs. Our team will happily guide your table.
          </p>
        </div>
      </div>
    </section>
  );
};
