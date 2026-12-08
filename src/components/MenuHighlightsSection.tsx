import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND,
  MENU_HIGHLIGHTS,
  buildWhatsAppOrderUrl,
  type MenuCategory,
} from '../data/brand';
import { useScrollReveal } from '../hooks/useBrandStatus';
import { DigitalMenuIcon, WhatsAppIcon } from './BrandIcons';

const FILTER_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'baratissimos', label: 'Baratos' },
  { id: 'porcoes', label: 'Porções' },
];

export const MenuHighlightsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('todos');
  const headerReveal = useScrollReveal<HTMLDivElement>(0);
  const gridReveal = useScrollReveal<HTMLDivElement>(60);

  const activeIndex = FILTER_TABS.findIndex((t) => t.id === activeCategory);
  const filteredItems =
    activeCategory === 'todos'
      ? MENU_HIGHLIGHTS
      : MENU_HIGHLIGHTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="cardapio"
      className="scroll-mt-20 border-b border-cream/10 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={headerReveal.ref}
          className={`reveal-item flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-amber-brand">
              🎄 Destaques da chapa
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-cream sm:text-3xl">
              Cardápio em destaque
            </h2>
            <p className="mt-1.5 text-sm text-sand">
              Os favoritos de Prazeres — consulte valores e o menu completo no
              Cardápio Digital.
            </p>
          </div>

          {/* Fluid sliding-indicator rounded category filter */}
          <div
            role="tablist"
            aria-label="Filtrar destaques do cardápio"
            className="relative grid w-full grid-cols-3 rounded-full border border-cream/10 bg-charcoal p-1 sm:w-auto sm:min-w-[300px]"
          >
            {/* Sliding active background indicator (GPU transform only) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-amber-brand transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
              }}
            />

            {FILTER_TABS.map((tab) => {
              const isSelected = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative z-10 flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-bold transition-colors duration-200 active:scale-[0.97] ${
                    isSelected
                      ? 'text-obsidian'
                      : 'text-sand hover:text-cream'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Crossfade + micro-scale filtered grid */}
        <div
          ref={gridReveal.ref}
          className={`reveal-item mt-7 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div
            key={activeCategory}
            className="animate-menu-filter grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => {
              const whatsappHref = buildWhatsAppOrderUrl(
                `Olá! Vim pelo site da Carango Hamburgueria e gostaria de pedir: ${item.name}.`
              );

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-cream/10 bg-charcoal p-5 transition-all duration-200 hover:-translate-y-1 hover:border-amber-brand/55 hover:bg-charcoal-light"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-amber-brand">
                        {item.categoryLabel}
                      </span>
                      <span className="text-[11px] font-medium text-sand">
                        {item.featuredTag}
                      </span>
                    </div>

                    <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-cream transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-sand">
                      {item.description}
                    </p>

                    <p className="mt-3 text-xs font-medium text-cream/70">
                      {item.tags.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-cream/10 pt-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#25D366]/15 px-3 text-xs font-bold text-[#25D366] transition-all duration-150 hover:bg-[#25D366] hover:text-obsidian active:scale-[0.97]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Pedir no WhatsApp</span>
                    </a>

                    <a
                      href={BRAND.menuUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver ${item.name} no Cardápio Digital`}
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-cream/15 px-3 text-xs font-semibold text-cream transition-colors hover:border-amber-brand/50 hover:text-amber-brand active:scale-[0.97]"
                    >
                      <span>Ver preço</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex w-full justify-center">
            <a
              href={BRAND.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-shimmer-track inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-amber-brand/45 bg-charcoal px-4 py-2 text-xs font-bold text-amber-brand transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-brand hover:text-obsidian active:scale-[0.97]"
            >
              <DigitalMenuIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Ver cardápio completo</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
