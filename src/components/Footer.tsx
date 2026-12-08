import React from 'react';
import { BRAND } from '../data/brand';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-cream/10 bg-obsidian pt-7 sm:pt-8"
      style={{ paddingBottom: 'calc(6.75rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-cream">
            {BRAND.name}
          </p>
          <p className="mt-0.5 text-xs text-sand">
            R. Luís Gonzaga, 102 B · Prazeres, Jaboatão dos Guararapes - PE · ©{' '}
            {currentYear}
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-sand"
        >
          <a
            href={BRAND.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-cream"
          >
            Cardápio
          </a>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-cream"
          >
            WhatsApp
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-cream"
          >
            Instagram
          </a>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-cream"
          >
            Maps
          </a>
          <a
            href={BRAND.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-cream"
          >
            Avaliar
          </a>
        </nav>
      </div>
    </footer>
  );
};
