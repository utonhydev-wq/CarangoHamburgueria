export interface ShowcaseVideo {
  id: 'porcoes' | 'baratissimos';
  tabLabel: string;
  title: string;
  subtitle: string;
  highlights: string[];
  src: string;
  poster: string;
  durationLabel: string;
}

export const BRAND = {
  name: 'Carango Hamburgueria',
  handle: '@carango_hamburgueria',
  slogan: 'Igual você, apaixonado por hambúrguer 🍔',
  logoUrl: 'https://i.postimg.cc/ncsgtLyT/logo.jpg',
  whatsappDisplay: '(81) 99541-8573',
  whatsappUrl:
    'https://wa.me/5581995418573?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Carango%20Hamburgueria%20e%20gostaria%20de%20fazer%20um%20pedido.',
  menuUrl:
    'https://app.cardapioweb.com/carango_burguer?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAadl2xb7WPNcLvjAq21iPbm7EOjCkD77vKgV5Be3n8fJWtg97fTQJ6Cul2MLvA_aem_rUgS9FCCqfpAZuXSgXqV4Q&utm_id=97760_v0_s00_e0_tv3',
  instagramUrl: 'https://www.instagram.com/carango_hamburgueria/',
  addressShort: 'Prazeres • Jaboatão 📍',
  addressFull: 'R. Luís Gonzaga, 102 B - Prazeres, Jaboatão dos Guararapes - PE',
  mapsUrl: 'https://maps.app.goo.gl/ctZWLkS248ohSN7C9',
  serviceMode: 'Loja e Delivery ⚡',
  hoursLabel: 'Todos os dias, das 18h às 23h ⏰',
  hoursCompact: 'Todos os dias • 18h às 23h ⏰',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJ4_1uMSbhqgcRSEVmhGepl-s',
} as const;

export type MenuCategory = 'todos' | 'baratissimos' | 'porcoes';

export interface MenuHighlightItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'todos'>;
  categoryLabel: string;
  description: string;
  tags: string[];
  featuredTag: string;
  videoId: ShowcaseVideo['id'];
  accentTone: 'amber' | 'ember';
}

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: 'porcoes',
    tabLabel: 'Empanados & Batata',
    title: 'Porções crocantes na hora',
    subtitle:
      'Empanados dourados na fritadeira, corte na tábua de madeira e batata crinkle com cheddar cremoso e cebolinha fresca.',
    highlights: ['Empanados crocantes', 'Batata crinkle', 'Cheddar & cebolinha'],
    src: '/assets/aistudio/carango_hamburgueria_1796682765_4047189742170822310_8569567182_a610c617.mp4',
    poster: '/assets/aistudio/poster_porcoes.jpg',
    durationLabel: '0:13',
  },
  {
    id: 'baratissimos',
    tabLabel: 'Novos Baratíssimos',
    title: 'Linha Novos Baratíssimos',
    subtitle:
      'Clássicos artesanais com sabor de brasa e preço que cabe na rotina: Carango Grill, Mini Gol e Carango Coalho.',
    highlights: ['Carango Grill', 'Mini Gol', 'Carango Coalho'],
    src: '/assets/aistudio/carango_hamburgueria_1795124075_4034113999106873544_8569567182_404fc0ca.mp4',
    poster: '/assets/aistudio/poster_baratissimos.jpg',
    durationLabel: '0:07',
  },
];

export const MENU_HIGHLIGHTS: MenuHighlightItem[] = [
  {
    id: 'carango-grill',
    name: 'Carango Grill',
    category: 'baratissimos',
    categoryLabel: 'Novos Baratíssimos',
    description:
      'Clássico artesanal com sabor marcante de brasa, pensado para quem quer qualidade na rotina com ótimo custo-benefício.',
    tags: ['Artesanal', 'Sabor de brasa', 'Novos Baratíssimos'],
    featuredTag: 'Linha Baratíssimos',
    videoId: 'baratissimos',
    accentTone: 'amber',
  },
  {
    id: 'mini-gol',
    name: 'Mini Gol',
    category: 'baratissimos',
    categoryLabel: 'Novos Baratíssimos',
    description:
      'Opção prática e saborosa da linha Novos Baratíssimos, ideal para matar a fome do dia a dia ou combinar com porções.',
    tags: ['Clássico', 'Custo-benefício', 'Novos Baratíssimos'],
    featuredTag: 'Linha Baratíssimos',
    videoId: 'baratissimos',
    accentTone: 'amber',
  },
  {
    id: 'carango-coalho',
    name: 'Carango Coalho',
    category: 'baratissimos',
    categoryLabel: 'Novos Baratíssimos',
    description:
      'Hambúrguer artesanal com toque regional de queijo coalho na chapa, reunindo suculência e preço acessível.',
    tags: ['Queijo coalho', 'Artesanal', 'Novos Baratíssimos'],
    featuredTag: 'Linha Baratíssimos',
    videoId: 'baratissimos',
    accentTone: 'amber',
  },
  {
    id: 'empanados-crocantes',
    name: 'Empanados Crocantes',
    category: 'porcoes',
    categoryLabel: 'Porções',
    description:
      'Empanados dourados na fritadeira, preparados na hora e servidos bem crocantes para dividir ou acompanhar seu burger.',
    tags: ['Feito na hora', 'Crocante', 'Porção'],
    featuredTag: 'Porção na hora',
    videoId: 'porcoes',
    accentTone: 'ember',
  },
  {
    id: 'batata-crinkle-cheddar',
    name: 'Batata Crinkle com Cheddar & Cebolinha',
    category: 'porcoes',
    categoryLabel: 'Porções',
    description:
      'Batata crinkle sequinha finalizada com cheddar cremoso e cebolinha fresca. Acompanhamento perfeito para qualquer pedido.',
    tags: ['Batata crinkle', 'Cheddar cremoso', 'Cebolinha fresca'],
    featuredTag: 'Mais desejada',
    videoId: 'porcoes',
    accentTone: 'ember',
  },
];

export function buildWhatsAppOrderUrl(customMessage: string): string {
  return `https://wa.me/5581995418573?text=${encodeURIComponent(customMessage)}`;
}
