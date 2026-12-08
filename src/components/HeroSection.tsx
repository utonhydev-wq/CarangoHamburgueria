import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useStoreStatus } from '../hooks/useBrandStatus';
import {
  CarangoFallbackEmblem,
  DigitalMenuIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { VideoShowcase } from './VideoShowcase';

export const HeroSection: React.FC = () => {
  const storeStatus = useStoreStatus();
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative border-b border-cream/10 py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Clean brand identity, live dynamic status & primary CTAs */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex items-center gap-4">
              {/* Clean floating brand emblem (no overlays on logo) */}
              <div
                className="hero-enter shrink-0"
                style={{ animationDelay: '0ms' }}
              >
                <div className="animate-logo-float relative h-14 w-14 overflow-hidden rounded-2xl border border-amber-brand/40 bg-charcoal shadow-lg shadow-obsidian/60 sm:h-16 sm:w-16">
                  {!logoError ? (
                    <img
                      src={BRAND.logoUrl}
                      alt="Logo Carango Hamburgueria"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-charcoal-light">
                      <CarangoFallbackEmblem className="h-10 w-10" />
                    </div>
                  )}
                </div>
              </div>

              {/* Handle + Dynamic Green/Red Real-Time Store Status */}
              <div
                className="hero-enter min-w-0"
                style={{ animationDelay: '70ms' }}
              >
                <p className="text-sm font-semibold tracking-tight text-cream/90">
                  {BRAND.handle}
                </p>

                <div
                  className={`mt-1 inline-flex items-center gap-2 text-sm font-semibold origin-left ${
                    storeStatus.isOpen
                      ? 'animate-status-float text-[#22c55e]'
                      : 'text-[#ef4444]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center"
                  >
                    {storeStatus.isOpen && (
                      <span className="animate-status-dot-glow absolute inset-0 rounded-full bg-[#22c55e]" />
                    )}
                    <span
                      className={`relative h-2.5 w-2.5 rounded-full ${
                        storeStatus.isOpen
                          ? 'bg-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.85)]'
                          : 'bg-[#ef4444]'
                      }`}
                    />
                  </span>
                  <span className="tabular-nums">{storeStatus.label}</span>
                </div>
              </div>
            </div>

            <h1
              className="hero-enter font-display headline-balance mt-6 text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-cream"
              style={{ animationDelay: '140ms' }}
            >
              Hambúrguer artesanal em Prazeres.
            </h1>

            <p
              className="hero-enter mt-3 max-w-lg text-base leading-relaxed text-sand"
              style={{ animationDelay: '200ms' }}
            >
              Igual você, apaixonado por hambúrguer. Peça online pelo cardápio
              digital ou fale direto no WhatsApp.
            </p>

            {/* Primary & Secondary CTAs with editorial shimmer & tactile feedback */}
            <div
              className="hero-enter mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '260ms' }}
            >
              <a
                href={BRAND.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer-track inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-amber-brand px-6 py-3 text-sm font-bold text-obsidian shadow-[0_6px_20px_rgba(245,183,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-brand/92 active:scale-[0.97] sm:text-base"
              >
                <DigitalMenuIcon className="h-5 w-5 shrink-0" />
                <span>Cardápio Digital</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer-track cta-shimmer-subtle inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-cream/15 bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-brand/45 hover:bg-charcoal-light active:scale-[0.97] sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>

            {/* Clean single-row essentials */}
            <div
              className="hero-enter mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-cream/10 pt-5 text-xs font-medium text-sand sm:text-sm"
              style={{ animationDelay: '320ms' }}
            >
              <span>R. Luís Gonzaga, 102 B · Prazeres</span>
              <span aria-hidden="true" className="text-cream/25">
                ·
              </span>
              <span>Loja e Delivery</span>
              <span aria-hidden="true" className="text-cream/25">
                ·
              </span>
              <span className="tabular-nums">Todos os dias, 18h às 23h</span>
            </div>
          </div>

          {/* Right column: Compact Video Showcase */}
          <div className="lg:col-span-5">
            <VideoShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
