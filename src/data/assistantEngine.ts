import {
  BRAND,
  MENU_HIGHLIGHTS,
  SHOWCASE_VIDEOS,
  buildWhatsAppOrderUrl,
  type MenuHighlightItem,
} from './brand';
import { getStoreStatusSaoPaulo } from '../hooks/useBrandStatus';

export interface AssistantAction {
  label: string;
  type: 'whatsapp' | 'link' | 'scroll';
  href?: string;
  scrollTargetId?: string;
}

export interface AssistantReply {
  text: string;
  actions: AssistantAction[];
}

export const QUICK_QUESTIONS: string[] = [
  '🍔 Quais são os lanches do cardápio?',
  '💰 Qual o lanche mais barato / mais pedido?',
  '🛵 Vocês fazem delivery ou retirada?',
  '⏰ Qual o horário e endereço?',
  '🎄 Tem promoção ou combo?',
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findMatchingMenuItems(normalizedQuery: string): MenuHighlightItem[] {
  const words = normalizedQuery.split(' ').filter((w) => w.length >= 3);
  if (words.length === 0) return [];

  return MENU_HIGHLIGHTS.filter((item) => {
    const searchable = normalizeText(
      `${item.name} ${item.categoryLabel} ${item.description} ${item.tags.join(' ')}`
    );

    if (searchable.includes(normalizedQuery) && normalizedQuery.length >= 4) {
      return true;
    }

    // Specific item keyword match
    const specificTerms = normalizeText(item.name)
      .split(' ')
      .filter((w) => w.length >= 3 && w !== 'com' && w !== 'para');

    return specificTerms.some((term) => words.includes(term));
  });
}

export function getAssistantReply(rawQuery: string): AssistantReply {
  const trimmed = rawQuery.trim();
  const q = normalizeText(trimmed);
  const storeStatus = getStoreStatusSaoPaulo();

  if (!q) {
    return {
      text: 'Olá! Pode perguntar sobre os lanches em destaque, porções, delivery, horário ou endereço da Carango Hamburgueria.',
      actions: [
        {
          label: 'Abrir Cardápio Digital',
          type: 'link',
          href: BRAND.menuUrl,
        },
      ],
    };
  }

  // 1. Check specific menu items first (Carango Grill, Mini Gol, Carango Coalho, Empanados, Batata Crinkle)
  const matchedItems = findMatchingMenuItems(q);
  const isAskingSpecificItem =
    matchedItems.length > 0 &&
    matchedItems.length <= 2 &&
    !q.includes('quais sao os lanches') &&
    !q.includes('mais barato') &&
    !q.includes('promocao');

  if (isAskingSpecificItem) {
    const primary = matchedItems[0];
    const itemsSummary = matchedItems
      .map((item) => `• ${item.name} (${item.categoryLabel}): ${item.description}`)
      .join('\n');

    return {
      text: `${itemsSummary}\n\nOs valores atualizados e adicionais ficam sempre ao vivo no Cardápio Digital ou direto no nosso WhatsApp.`,
      actions: [
        {
          label: `Pedir ${primary.name} no WhatsApp`,
          type: 'whatsapp',
          href: buildWhatsAppOrderUrl(
            `Olá! Vim pelo site da Carango Hamburgueria e gostaria de pedir: ${primary.name}.`
          ),
        },
        {
          label: 'Ver preço no Cardápio',
          type: 'link',
          href: BRAND.menuUrl,
        },
        {
          label: 'Ver destaque na página',
          type: 'scroll',
          scrollTargetId: 'cardapio',
        },
      ],
    };
  }

  // 2. Cheapest / Most Popular / Pricing
  if (
    q.includes('barato') ||
    q.includes('baratissimo') ||
    q.includes('mais pedido') ||
    q.includes('favorito') ||
    q.includes('preco') ||
    q.includes('valor') ||
    q.includes('custa')
  ) {
    const baratissimos = MENU_HIGHLIGHTS.filter(
      (i) => i.category === 'baratissimos'
    )
      .map((i) => i.name)
      .join(', ');

    return {
      text: `Para economia no dia a dia, o destaque é a linha Novos Baratíssimos: ${baratissimos} — artesanais com sabor de brasa e ótimo custo-benefício.\n\nNas porções, a Batata Crinkle com Cheddar & Cebolinha e os Empanados Crocantes fazem muito sucesso. Confira os valores exatos de hoje no Cardápio Digital:`,
      actions: [
        {
          label: 'Ver preços no Cardápio',
          type: 'link',
          href: BRAND.menuUrl,
        },
        {
          label: 'Pedir Baratíssimos no WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppOrderUrl(
            'Olá! Vim pelo site da Carango Hamburgueria e quero saber os valores da linha Novos Baratíssimos para fazer um pedido.'
          ),
        },
        {
          label: 'Ver destaques na página',
          type: 'scroll',
          scrollTargetId: 'cardapio',
        },
      ],
    };
  }

  // 3. Promotions / Combos / Christmas
  if (
    q.includes('promocao') ||
    q.includes('promo') ||
    q.includes('combo') ||
    q.includes('desconto') ||
    q.includes('oferta') ||
    q.includes('natal')
  ) {
    return {
      text: `🎄 Aqui na Carango você encontra a linha Novos Baratíssimos (Carango Grill, Mini Gol e Carango Coalho) todos os dias.\n\nCombos e ofertas especiais de fim de ano ficam atualizados direto no Cardápio Digital e no nosso Instagram (${BRAND.handle}).`,
      actions: [
        {
          label: 'Ver combos no Cardápio',
          type: 'link',
          href: BRAND.menuUrl,
        },
        {
          label: 'Perguntar promo no WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppOrderUrl(
            'Olá! Vim pelo site da Carango Hamburgueria e gostaria de saber quais combos ou promoções estão disponíveis hoje.'
          ),
        },
      ],
    };
  }

  // 4. Delivery / Pickup
  if (
    q.includes('delivery') ||
    q.includes('entrega') ||
    q.includes('retirada') ||
    q.includes('retirar') ||
    q.includes('buscar') ||
    q.includes('taxa') ||
    q.includes('frete') ||
    q.includes('loja fisica')
  ) {
    return {
      text: `Sim! Trabalhamos com Loja Física (consumo no local ou retirada) e Delivery em Prazeres e região, todos os dias das 18h às 23h.\n\nVocê pode calcular a entrega e finalizar direto no Cardápio Digital ou chamar nossa equipe no WhatsApp.`,
      actions: [
        {
          label: 'Pedir Delivery no WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppOrderUrl(
            'Olá! Vim pelo site da Carango Hamburgueria e quero fazer um pedido para delivery/retirada.'
          ),
        },
        {
          label: 'Abrir Cardápio Digital',
          type: 'link',
          href: BRAND.menuUrl,
        },
      ],
    };
  }

  // 5. Hours / Open Now / Address / Location
  if (
    q.includes('horario') ||
    q.includes('hora') ||
    q.includes('aberto') ||
    q.includes('fechado') ||
    q.includes('abre') ||
    q.includes('fecha') ||
    q.includes('funciona') ||
    q.includes('endereco') ||
    q.includes('onde') ||
    q.includes('localizacao') ||
    q.includes('rua') ||
    q.includes('prazeres') ||
    q.includes('mapa')
  ) {
    const statusLine = storeStatus.isOpen
      ? 'Status agora: Aberto agora (18h às 23h).'
      : 'Status agora: Fechado agora — abrimos todos os dias às 18h.';

    return {
      text: `Funcionamos todos os dias, das 18h às 23h.\n${statusLine}\n\nEndereço: ${BRAND.addressFull}.`,
      actions: [
        {
          label: 'Ver mapa na página',
          type: 'scroll',
          scrollTargetId: 'localizacao',
        },
        {
          label: 'Abrir no Google Maps',
          type: 'link',
          href: BRAND.mapsUrl,
        },
        {
          label: 'Falar no WhatsApp',
          type: 'whatsapp',
          href: BRAND.whatsappUrl,
        },
      ],
    };
  }

  // 6. Drinks / Beverages
  if (
    q.includes('bebida') ||
    q.includes('refri') ||
    q.includes('refrigerante') ||
    q.includes('coca') ||
    q.includes('guarana') ||
    q.includes('suco') ||
    q.includes('agua') ||
    q.includes('milkshake')
  ) {
    return {
      text: 'Todas as opções de bebidas disponíveis hoje e seus valores atualizados aparecem direto no nosso Cardápio Digital. Se preferir, nossa equipe confirma na hora pelo WhatsApp!',
      actions: [
        {
          label: 'Ver bebidas no Cardápio',
          type: 'link',
          href: BRAND.menuUrl,
        },
        {
          label: 'Consultar no WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppOrderUrl(
            'Olá! Vim pelo site da Carango Hamburgueria e gostaria de saber quais bebidas vocês têm disponíveis hoje.'
          ),
        },
      ],
    };
  }

  // 7. Full menu / Burgers / Sides overview
  if (
    q.includes('lanche') ||
    q.includes('hamburguer') ||
    q.includes('burger') ||
    q.includes('cardapio') ||
    q.includes('menu') ||
    q.includes('porcao') ||
    q.includes('porcoes') ||
    q.includes('acompanhamento') ||
    q.includes('comer') ||
    q.includes('opcoes')
  ) {
    const burgers = MENU_HIGHLIGHTS.filter((i) => i.category === 'baratissimos')
      .map((i) => i.name)
      .join(', ');
    const sides = MENU_HIGHLIGHTS.filter((i) => i.category === 'porcoes')
      .map((i) => i.name)
      .join(' e ');
    const videosCount = SHOWCASE_VIDEOS.length;

    return {
      text: `Nos destaques da casa aqui no site temos:\n• Novos Baratíssimos: ${burgers}\n• Porções na hora: ${sides}\n\nAlém dos ${videosCount} vídeos reais da chapa, o cardápio completo com todos os burgers artesanais, adicionais e bebidas está no Cardápio Digital.`,
      actions: [
        {
          label: 'Ver destaques na página',
          type: 'scroll',
          scrollTargetId: 'cardapio',
        },
        {
          label: 'Abrir Cardápio Completo',
          type: 'link',
          href: BRAND.menuUrl,
        },
        {
          label: 'Pedir no WhatsApp',
          type: 'whatsapp',
          href: BRAND.whatsappUrl,
        },
      ],
    };
  }

  // 8. Instagram / Reviews
  if (
    q.includes('instagram') ||
    q.includes('insta') ||
    q.includes('avaliar') ||
    q.includes('avaliacao') ||
    q.includes('google')
  ) {
    return {
      text: `Você pode acompanhar novidades em ${BRAND.handle} no Instagram ou deixar sua avaliação da Carango no Google.`,
      actions: [
        {
          label: 'Abrir Instagram',
          type: 'link',
          href: BRAND.instagramUrl,
        },
        {
          label: 'Avaliar no Google',
          type: 'link',
          href: BRAND.googleReviewUrl,
        },
      ],
    };
  }

  // 9. Friendly fallback forwarding exact question to official WhatsApp
  return {
    text: `Não encontrei esse detalhe cadastrado aqui no resumo do site, mas nossa equipe responde rapidinho no WhatsApp (${BRAND.whatsappDisplay}) ou você pode conferir tudo no Cardápio Digital!`,
    actions: [
      {
        label: 'Enviar dúvida no WhatsApp',
        type: 'whatsapp',
        href: buildWhatsAppOrderUrl(
          `Olá! Vim pelo site da Carango Hamburgueria e tenho uma dúvida: ${trimmed}`
        ),
      },
      {
        label: 'Abrir Cardápio Digital',
        type: 'link',
        href: BRAND.menuUrl,
      },
    ],
  };
}
