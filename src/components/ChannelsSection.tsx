import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useScrollReveal } from '../hooks/useBrandStatus';
import {
  DigitalMenuIcon,
  GoogleGIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './BrandIcons';

export const ChannelsSection: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const headingReveal = useScrollReveal<HTMLDivElement>(0);
  const card1Reveal = useScrollReveal<HTMLAnchorElement>(0);
  const card2Reveal = useScrollReveal<HTMLDivElement>(50);
  const card3Reveal = useScrollReveal<HTMLAnchorElement>(100);
  const card4Reveal = useScrollReveal<HTMLAnchorElement>(150);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND.whatsappDisplay;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    }
  };

  return (
    <section
      id="canais"
      className="scroll-mt-20 border-b border-cream/10 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={headingReveal.ref}
          className={`reveal-item flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between ${
            headingReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-amber-brand">
              Acesso rápido
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-cream sm:text-3xl">
              Canais oficiais
            </h2>
          </div>
          <p className="text-sm text-sand">
            Escolha por onde pedir ou falar com a loja.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {/* Card 1: Cardápio Digital */}
          <a
            ref={card1Reveal.ref}
            href={BRAND.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal-item group flex items-center justify-between gap-4 rounded-2xl border border-amber-brand/35 bg-charcoal p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-brand/60 hover:bg-charcoal-light active:scale-[0.97] ${
              card1Reveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-brand text-obsidian">
                <DigitalMenuIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-cream sm:text-lg">
                  Cardápio Digital
                </h3>
                <p className="mt-0.5 truncate text-xs text-sand sm:text-sm">
                  Hambúrgueres, porções e combos online
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-amber-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Card 2: WhatsApp Direto */}
          <div
            ref={card2Reveal.ref}
            className={`reveal-item flex items-center justify-between gap-3 rounded-2xl border border-cream/10 bg-charcoal p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cream/25 ${
              card2Reveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-1 items-center gap-4 active:scale-[0.98]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-cream transition-colors group-hover:text-amber-brand sm:text-lg">
                  WhatsApp
                </h3>
                <p className="mt-0.5 truncate tabular-nums text-xs text-sand sm:text-sm">
                  {BRAND.whatsappDisplay} · Pedidos e dúvidas
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              aria-label="Copiar número de WhatsApp"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-cream/15 px-3 text-xs font-semibold text-cream/90 transition-all duration-150 hover:border-cream/30 hover:bg-charcoal-light active:scale-[0.97]"
            >
              {copiedPhone ? (
                <>
                  <Check className="h-3.5 w-3.5 text-amber-brand" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-sand" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          {/* Card 3: Instagram */}
          <a
            ref={card3Reveal.ref}
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal-item group flex items-center justify-between gap-4 rounded-2xl border border-cream/10 bg-charcoal p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cream/25 hover:bg-charcoal-light active:scale-[0.97] ${
              card3Reveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-cream sm:text-lg">
                  Instagram
                </h3>
                <p className="mt-0.5 truncate text-xs text-sand sm:text-sm">
                  {BRAND.handle} · Novidades e bastidores
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-sand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream" />
          </a>

          {/* Card 4: Avalie no Google */}
          <a
            id="avaliacao"
            ref={card4Reveal.ref}
            href={BRAND.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal-item group scroll-mt-24 flex items-center justify-between gap-4 rounded-2xl border border-cream/10 bg-charcoal p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cream/25 hover:bg-charcoal-light active:scale-[0.97] ${
              card4Reveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream/10">
                <GoogleGIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-cream sm:text-lg">
                  Avaliar no Google
                </h3>
                <p className="mt-0.5 truncate text-xs text-sand sm:text-sm">
                  Deixe sua nota sobre a Carango
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-sand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream" />
          </a>
        </div>
      </div>
    </section>
  );
};
