import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, MapPin, Truck } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useScrollReveal, useStoreStatus } from '../hooks/useBrandStatus';
import { GoogleMapsPinIcon } from './BrandIcons';

export const LocationSection: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const storeStatus = useStoreStatus();
  const infoCardReveal = useScrollReveal<HTMLDivElement>(0);
  const mapCardReveal = useScrollReveal<HTMLDivElement>(50);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.addressFull);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND.addressFull;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  return (
    <section id="localizacao" className="scroll-mt-20 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left column: Store info & directions */}
          <div
            ref={infoCardReveal.ref}
            className={`reveal-item flex flex-col justify-between rounded-2xl border border-cream/10 bg-charcoal p-6 lg:col-span-6 ${
              infoCardReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-xs font-semibold text-amber-brand">
                Onde Estamos
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-cream">
                Loja física e delivery
              </h2>

              <div className="mt-5 divide-y divide-cream/10">
                <div className="flex items-start gap-3 py-3.5 first:pt-0">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand"
                  />
                  <div>
                    <p className="text-xs font-semibold text-sand">Endereço</p>
                    <p className="mt-0.5 text-sm font-medium text-cream">
                      {BRAND.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand"
                  />
                  <div>
                    <p className="text-xs font-semibold text-sand">Horário</p>
                    <p className="mt-0.5 tabular-nums text-sm font-medium text-cream">
                      Todos os dias, das 18h às 23h
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        storeStatus.isOpen ? 'text-[#22c55e]' : 'text-[#ef4444]'
                      }`}
                    >
                      {storeStatus.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5 last:pb-0">
                  <Truck
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand"
                  />
                  <div>
                    <p className="text-xs font-semibold text-sand">
                      Atendimento
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-cream">
                      Consumo no local, retirada e delivery em Prazeres
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-brand px-4 text-xs font-bold text-obsidian transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-brand/90 active:scale-[0.97] sm:text-sm"
              >
                <GoogleMapsPinIcon className="h-4 w-4 shrink-0" />
                <span>Abrir no Maps</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-cream/15 bg-obsidian/50 px-4 text-xs font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-cream/30 hover:bg-charcoal-light active:scale-[0.97] sm:text-sm"
              >
                {copiedAddress ? (
                  <>
                    <Check className="h-4 w-4 text-amber-brand" />
                    <span>Endereço copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-sand" />
                    <span>Copiar endereço</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column: Embedded interactive map */}
          <div
            ref={mapCardReveal.ref}
            className={`reveal-item relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-cream/10 bg-charcoal lg:col-span-6 lg:min-h-0 ${
              mapCardReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <iframe
              title="Mapa da Carango Hamburgueria em Prazeres, Jaboatão dos Guararapes"
              src="https://www.google.com/maps?q=R.+Lu%C3%ADs+Gonzaga,+102+B+-+Prazeres,+Jaboat%C3%A3o+dos+Guararapes+-+PE&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[260px] w-full flex-1 border-0 contrast-[1.04] grayscale-[0.25]"
            />

            <div className="flex items-center justify-between gap-4 border-t border-cream/10 bg-charcoal px-4 py-3">
              <span className="truncate text-xs font-medium text-sand">
                R. Luís Gonzaga, 102 B · Prazeres
              </span>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-amber-brand transition-colors hover:text-cream"
              >
                <span>Ver rota</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
