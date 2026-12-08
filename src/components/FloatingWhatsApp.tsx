import React from 'react';
import { BRAND } from '../data/brand';
import { WhatsAppIcon } from './BrandIcons';
import { CarangoAssistant } from './CarangoAssistant';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div
      className="fixed z-40 flex flex-col items-end gap-3"
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(1rem + env(safe-area-inset-right, 0px))',
      }}
    >
      {/* Coded Virtual Assistant positioned directly above WhatsApp */}
      <CarangoAssistant />

      {/* Floating WhatsApp CTA with subtle pulse ring */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fazer pedido pelo WhatsApp da Carango Hamburgueria"
          title="Pedir pelo WhatsApp"
          className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-obsidian shadow-lg shadow-obsidian/50 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-[0.97]"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
};
