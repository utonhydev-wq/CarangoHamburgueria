import React from 'react';
import { BRAND } from '../data/brand';
import { useReadingProgress } from '../hooks/useBrandStatus';

export const Header: React.FC = () => {
  const progress = useReadingProgress();

  return (
    <>
      {/* Fixed 2.5px scroll reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-amber-brand transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header
        className="sticky top-0 z-40 border-b border-cream/10 bg-obsidian/96 md:bg-obsidian/90 md:backdrop-blur-sm"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#inicio"
            className="font-display shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-cream transition-colors hover:text-amber-brand sm:text-xl"
          >
            {BRAND.name}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-medium text-sand md:flex"
          >
            <a
              href="#cardapio"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-cream"
            >
              Cardápio
            </a>
            <a
              href="#canais"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-cream"
            >
              Canais
            </a>
            <a
              href="#localizacao"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-cream"
            >
              Onde Estamos
            </a>
            <a
              href="#avaliacao"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-cream"
            >
              Avaliar
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <a
              href={BRAND.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-amber-brand px-4 text-xs font-bold tracking-wide text-obsidian transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-brand/90 active:scale-[0.97] sm:px-5 sm:text-sm"
            >
              Pedir Agora
            </a>
          </div>
        </div>
      </header>
    </>
  );
};
